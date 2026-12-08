import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Plus,
  Search,
  Upload,
  Trash2,
  Save,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Image as ImageIcon,
  Images,
  Edit3,
  Fingerprint,
  RefreshCw,
  X,
  Lock,
  LogIn,
  LogOut,
} from 'lucide-react';
import {
  ExternalGameProvider,
  Game,
  ImageVerificationStatus,
  Platform,
} from '../types';
import { categories, platforms as allPlatformInfos } from '../data';
import {
  saveGameToFirebase,
  deleteGameFromFirebase,
  User,
} from '../firebase';
import {
  getCanonicalGameId,
  inferGameEdition,
  isTrustedGameImageUrl,
  verifyGameMedia,
} from '../utils/imageVerification';
import { GameImage } from './GameImage';
import { GameHubLogo } from './GameHubLogo';
import { sound } from '../utils/sound';

interface AdminPanelProps {
  games: Game[];
  user: User | null;
  isAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  initialEditGame?: Game | null;
  onClearInitialEdit?: () => void;
}

const VERIFICATION_STATUSES: ImageVerificationStatus[] = [
  'Verified',
  'Pending verification',
  'Rejected',
  'Missing picture',
];

const PROVIDERS: ExternalGameProvider[] = ['Steam', 'IGDB', 'RAWG', 'Official', 'None'];

/**
 * Compresses an uploaded image file cleanly to a WebP/JPEG data URL under 170KB
 * so it complies with Firestore document size limits and trusted image checks.
 */
async function compressImageFile(file: File, maxWidth = 800, maxBytes = 170_000): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.84;
        let dataUrl = canvas.toDataURL('image/webp', quality);
        while (dataUrl.length > maxBytes && quality > 0.3) {
          quality -= 0.12;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > 240_000) {
          reject(new Error('Image is too large even after compression. Please pick a smaller image.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface EditorFormState {
  isNew: boolean;
  gameId: string;
  externalProvider: ExternalGameProvider;
  externalGameId: string;
  gameTitle: string;
  gameEdition: string;
  releaseYear: number;
  releaseDate: string;
  developer: string;
  publisher: string;
  category: string;
  subcategory: string;
  platforms: Platform[];
  description: string;
  gameCover: string;
  gameLogo: string;
  gameIcon: string;
  screenshots: string[];
  trailerUrl: string;
  officialUrl: string;
  price: string;
  priceType: 'Free' | 'Paid' | 'Free to Play';
  rating: number;
  ageRating: string;
  featured: boolean;
  imageVerificationStatus: ImageVerificationStatus;
}

function buildFormFromGame(game: Game): EditorFormState {
  const canonicalId = getCanonicalGameId(game);
  const title = game.gameTitle || game.name || '';
  return {
    isNew: false,
    gameId: canonicalId,
    externalProvider: game.externalProvider || 'None',
    externalGameId: game.externalGameId || '',
    gameTitle: title,
    gameEdition: game.gameEdition || inferGameEdition(title),
    releaseYear: game.releaseYear || 2024,
    releaseDate: game.releaseDate || `${game.releaseYear || 2024}-01-01`,
    developer: game.developer || '',
    publisher: game.publisher || '',
    category: String(game.category || 'Action'),
    subcategory: game.subcategory || 'General',
    platforms: game.platforms?.length ? [...game.platforms] : ['PC'],
    description: game.description || '',
    gameCover: game.gameCover ?? game.images?.poster ?? '',
    gameLogo: game.gameLogo ?? game.images?.logo ?? '',
    gameIcon: game.gameIcon ?? game.images?.icon ?? '',
    screenshots: [...(game.screenshots || game.images?.screenshots || [])].slice(0, 6),
    trailerUrl: game.trailerUrl || '',
    officialUrl: game.officialUrl || game.stores?.officialWebsite || '',
    price: game.pricing?.price || 'Free to Play',
    priceType: game.pricing?.type || 'Free to Play',
    rating: game.rating ?? 4.5,
    ageRating: game.ageRating || 'Teen',
    featured: Boolean(game.featured),
    imageVerificationStatus: game.imageVerificationStatus || 'Pending verification',
  };
}

function createBlankForm(nextNumericId: number): EditorFormState {
  const year = new Date().getFullYear();
  return {
    isNew: true,
    gameId: `SBG-${String(nextNumericId).padStart(5, '0')}`,
    externalProvider: 'None',
    externalGameId: '',
    gameTitle: '',
    gameEdition: 'Standard Edition',
    releaseYear: year,
    releaseDate: `${year}-01-01`,
    developer: '',
    publisher: '',
    category: 'Open World',
    subcategory: 'Action Adventure',
    platforms: ['PC'],
    description: '',
    gameCover: '',
    gameLogo: '',
    gameIcon: '',
    screenshots: [],
    trailerUrl: '',
    officialUrl: '',
    price: 'Free to Play',
    priceType: 'Free to Play',
    rating: 4.5,
    ageRating: 'Teen',
    featured: false,
    imageVerificationStatus: 'Pending verification',
  };
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  games,
  user,
  isAdmin,
  onSignIn,
  onSignOut,
  initialEditGame,
  onClearInitialEdit,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ImageVerificationStatus>('All');
  const [pageSize, setPageSize] = useState(40);
  const [editor, setEditor] = useState<EditorFormState | null>(null);
  const [newShotUrl, setNewShotUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [brokenFields, setBrokenFields] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialEditGame && isAdmin) {
      setEditor(buildFormFromGame(initialEditGame));
      setBrokenFields({});
      setFeedback(null);
      setConfirmDelete(false);
      if (onClearInitialEdit) onClearInitialEdit();
    }
  }, [initialEditGame, isAdmin, onClearInitialEdit]);

  const stats = useMemo(() => {
    let verified = 0;
    let pending = 0;
    let rejected = 0;
    let missing = 0;
    for (const g of games) {
      const st = g.imageVerificationStatus || 'Missing picture';
      if (st === 'Verified') verified++;
      else if (st === 'Pending verification') pending++;
      else if (st === 'Rejected') rejected++;
      else missing++;
    }
    return { total: games.length, verified, pending, rejected, missing };
  }, [games]);

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    return games.filter((g) => {
      const st = g.imageVerificationStatus || 'Missing picture';
      if (statusFilter !== 'All' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        (g.gameId || '').toLowerCase().includes(q) ||
        (g.externalGameId || '').toLowerCase().includes(q) ||
        g.name.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [games, search, statusFilter]);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'gameCover' | 'gameLogo' | 'gameIcon' | 'screenshot'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editor) return;
    try {
      const maxWidth = target === 'gameLogo' || target === 'gameIcon' ? 420 : 760;
      const maxBytes = target === 'screenshot' ? 110_000 : 165_000;
      const dataUrl = await compressImageFile(file, maxWidth, maxBytes);
      if (target === 'screenshot') {
        if (editor.screenshots.length >= 6) {
          setFeedback({ type: 'error', text: 'Maximum 6 screenshots per game.' });
          return;
        }
        setEditor({ ...editor, screenshots: [...editor.screenshots, dataUrl] });
      } else {
        setEditor({ ...editor, [target]: dataUrl });
        setBrokenFields((prev) => ({ ...prev, [target]: false }));
      }
      setFeedback({ type: 'success', text: `Uploaded and optimized ${file.name} for Firebase.` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed.',
      });
    }
  };

  const handleSave = async () => {
    if (!editor) return;
    if (!editor.gameTitle.trim()) {
      setFeedback({ type: 'error', text: 'Game title is required.' });
      return;
    }
    if (!editor.developer.trim() || !editor.publisher.trim()) {
      setFeedback({ type: 'error', text: 'Developer and publisher are required.' });
      return;
    }
    if (editor.platforms.length === 0) {
      setFeedback({ type: 'error', text: 'Select at least one supported platform.' });
      return;
    }

    const mediaFields: [string, string][] = [
      ['Cover', editor.gameCover],
      ['Logo', editor.gameLogo],
      ['Icon', editor.gameIcon],
    ];
    for (const [label, url] of mediaFields) {
      if (url.trim() && !isTrustedGameImageUrl(url.trim())) {
        setFeedback({
          type: 'error',
          text: `${label} URL rejected: use an official CDN (Steam, IGDB, RAWG, PlayStation, Xbox, Nintendo, publisher CDN) or upload directly.`,
        });
        return;
      }
    }

    if (editor.imageVerificationStatus === 'Verified' && !editor.gameCover.trim()) {
      setFeedback({
        type: 'error',
        text: 'Cannot mark as Verified without a valid official cover picture.',
      });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const savedId = await saveGameToFirebase({
        gameId: editor.gameId,
        externalProvider: editor.externalProvider,
        externalGameId: editor.externalGameId.trim() || null,
        name: editor.gameTitle.trim(),
        gameTitle: editor.gameTitle.trim(),
        gameEdition: editor.gameEdition.trim() || 'Standard Edition',
        releaseYear: Number(editor.releaseYear) || new Date().getFullYear(),
        releaseDate: editor.releaseDate.trim() || `${editor.releaseYear}-01-01`,
        developer: editor.developer.trim(),
        publisher: editor.publisher.trim(),
        category: editor.category,
        subcategory: editor.subcategory,
        platforms: editor.platforms,
        description: editor.description.trim(),
        gameCover: editor.gameCover.trim(),
        gameLogo: editor.gameLogo.trim(),
        gameIcon: editor.gameIcon.trim() || editor.gameCover.trim(),
        screenshots: editor.screenshots
          .filter((s) => s.trim() && isTrustedGameImageUrl(s.trim()))
          .slice(0, 6),
        trailerUrl: editor.trailerUrl.trim(),
        officialUrl: editor.officialUrl.trim(),
        pricing: {
          price: editor.price.trim() || 'Free to Play',
          type: editor.priceType,
        },
        rating: Number(editor.rating) || 4.5,
        ageRating: editor.ageRating,
        featured: editor.featured,
        imageVerificationStatus: editor.imageVerificationStatus,
      });
      sound.playBookmark();
      setFeedback({
        type: 'success',
        text: `Saved ${editor.gameTitle} (${savedId}) to Firebase Firestore.`,
      });
      setEditor({ ...editor, isNew: false });
      setConfirmDelete(false);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save changes to Firebase.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOverride = async (gameId: string) => {
    setSaving(true);
    setFeedback(null);
    try {
      await deleteGameFromFirebase(gameId);
      setFeedback({ type: 'success', text: `Removed Firebase record ${gameId}.` });
      setEditor(null);
      setConfirmDelete(false);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to remove record.',
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full bg-[#050508] border border-[#38204F] rounded-xl px-3 py-2 text-xs text-white placeholder-[#B8B4C2]/50 focus:outline-none focus:border-[#A020F0] focus:shadow-[0_0_12px_rgba(160,32,240,0.25)] transition-all';
  const labelClass = 'block text-[10px] font-black uppercase tracking-wider text-[#C45AFF] mb-1';

  // Access Gate if not signed in as verified Admin
  if (!user || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto py-12 sm:py-16">
        <div className="glass-panel rounded-3xl p-8 text-center space-y-6 border border-[#38204F] bg-[#100C18]/95 shadow-[0_0_50px_rgba(160,32,240,0.2)]">
          <div className="flex justify-center">
            <GameHubLogo size="md" />
          </div>

          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0B0912] border border-[#A020F0]/50 flex items-center justify-center shadow-[0_0_24px_rgba(160,32,240,0.3)]">
            <Lock className="w-7 h-7 text-[#00D69A]" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-black text-2xl text-white">
              GAMEHUB Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#B8B4C2] leading-relaxed">
              {user
                ? `Signed in as ${user.email}. Administrator privileges are required to edit game metadata, upload verified covers, and save records to Firebase.`
                : 'Sign in with an authorized administrator Google account to manage unique game IDs, verify official covers, logos, and screenshots, and persist updates to Firebase.'}
            </p>
          </div>

          {!user ? (
            <button
              onClick={onSignIn}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl neon-glow-btn text-white font-black text-xs uppercase tracking-wider cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In with Google</span>
            </button>
          ) : (
            <button
              onClick={onSignOut}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B0912] hover:bg-[#1a112a] border border-[#38204F] hover:border-[#A020F0] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-[#C45AFF]" />
              <span>Switch Account</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Admin Header & Add New Game CTA */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-[#38204F] bg-[#100C18]/95 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[#00D69A] text-[11px] font-black uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-[#C45AFF]" />
            <span>GAMEHUB Admin Control Center</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
            Game ID &amp; Artwork Verification Manager
          </h1>
          <p className="text-xs sm:text-sm text-[#B8B4C2]">
            Verify unique game IDs, upload official covers, logos, and screenshots, replace broken media, and save changes to Firebase.
          </p>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            setEditor(createBlankForm(games.length + 1));
            setBrokenFields({});
            setFeedback(null);
            setConfirmDelete(false);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl neon-glow-btn text-white font-black text-xs uppercase tracking-wider cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Game</span>
        </button>
      </div>

      {/* Verification Status Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          onClick={() => setStatusFilter(statusFilter === 'Verified' ? 'All' : 'Verified')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'Verified'
              ? 'bg-[#00D69A]/15 border-[#00D69A] shadow-[0_0_20px_rgba(0,214,154,0.2)]'
              : 'bg-[#100C18] border-[#38204F] hover:border-[#00D69A]/70'
          }`}
        >
          <div className="flex items-center justify-between text-[#00D69A] mb-1">
            <span className="text-[11px] font-black uppercase tracking-wider">Verified</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="font-mono font-black text-2xl text-white tabular-nums">
            {stats.verified.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#B8B4C2]">Official art matched to ID</div>
        </button>

        <button
          onClick={() =>
            setStatusFilter(statusFilter === 'Pending verification' ? 'All' : 'Pending verification')
          }
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'Pending verification'
              ? 'bg-[#A020F0]/20 border-[#C45AFF] shadow-[0_0_20px_rgba(160,32,240,0.25)]'
              : 'bg-[#100C18] border-[#38204F] hover:border-[#C45AFF]/70'
          }`}
        >
          <div className="flex items-center justify-between text-[#C45AFF] mb-1">
            <span className="text-[11px] font-black uppercase tracking-wider">Pending</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="font-mono font-black text-2xl text-white tabular-nums">
            {stats.pending.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#B8B4C2]">Awaiting admin review</div>
        </button>

        <button
          onClick={() =>
            setStatusFilter(statusFilter === 'Missing picture' ? 'All' : 'Missing picture')
          }
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'Missing picture'
              ? 'bg-[#A020F0]/15 border-[#A020F0] shadow-[0_0_20px_rgba(160,32,240,0.25)]'
              : 'bg-[#100C18] border-[#38204F] hover:border-[#A020F0]'
          }`}
        >
          <div className="flex items-center justify-between text-[#C45AFF] mb-1">
            <span className="text-[11px] font-black uppercase tracking-wider">Missing Picture</span>
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="font-mono font-black text-2xl text-white tabular-nums">
            {stats.missing.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#B8B4C2]">Showing verified placeholder</div>
        </button>

        <button
          onClick={() => setStatusFilter(statusFilter === 'Rejected' ? 'All' : 'Rejected')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'Rejected'
              ? 'bg-rose-950/50 border-rose-400 shadow-lg'
              : 'bg-[#100C18] border-[#38204F] hover:border-rose-400/70'
          }`}
        >
          <div className="flex items-center justify-between text-rose-400 mb-1">
            <span className="text-[11px] font-black uppercase tracking-wider">Rejected</span>
            <XCircle className="w-4 h-4" />
          </div>
          <div className="font-mono font-black text-2xl text-white tabular-nums">
            {stats.rejected.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#B8B4C2]">Mismatched / blocked media</div>
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between gap-3 text-xs sm:text-sm font-bold ${
            feedback.type === 'success'
              ? 'bg-[#00D69A]/12 border-[#00D69A]/50 text-[#00D69A]'
              : 'bg-rose-950/60 border-rose-500/60 text-rose-200'
          }`}
        >
          <span>{feedback.text}</span>
          <button onClick={() => setFeedback(null)} className="p-1 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-[#38204F] bg-[#100C18]/90 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#C45AFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by unique Game ID (SBG-00001), External ID, title, or developer..."
            className="w-full bg-[#050508] text-white placeholder-[#B8B4C2]/60 text-xs sm:text-sm rounded-xl pl-10 pr-4 py-2.5 border border-[#38204F] focus:outline-none focus:border-[#A020F0]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | ImageVerificationStatus)}
          className="bg-[#050508] text-white text-xs sm:text-sm font-bold rounded-xl px-4 py-2.5 border border-[#38204F] focus:outline-none focus:border-[#00D69A]"
        >
          <option value="All">All Statuses ({stats.total.toLocaleString()})</option>
          {VERIFICATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Main Split: Game Directory Table + Active Editor Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Table List */}
        <div
          className={`${
            editor ? 'xl:col-span-6' : 'xl:col-span-12'
          } glass-panel rounded-2xl border border-[#38204F] bg-[#100C18]/95 overflow-hidden`}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#0B0912] border-b border-[#38204F] text-[10px] uppercase tracking-wider text-[#C45AFF]">
                  <th className="py-3 px-4">Cover</th>
                  <th className="py-3 px-4">Unique ID / Title</th>
                  <th className="py-3 px-4 hidden sm:table-cell">External ID</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#38204F]/50">
                {filteredGames.slice(0, pageSize).map((g) => {
                  const media = verifyGameMedia(g);
                  const isSelected = editor?.gameId === media.gameId;
                  return (
                    <tr
                      key={media.gameId}
                      className={`hover:bg-[#A020F0]/10 transition-colors ${
                        isSelected ? 'bg-[#A020F0]/18' : ''
                      }`}
                    >
                      <td className="py-2.5 px-4">
                        <div className="w-16 h-10 rounded-lg overflow-hidden border border-[#38204F] bg-[#050508]">
                          <GameImage
                            src={media.coverUrl}
                            alt={g.name}
                            gameName={g.name}
                            gameId={media.gameId}
                            category={g.category}
                            verificationStatus={media.status}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-mono text-[10px] text-[#C45AFF] font-bold">
                          {media.gameId}
                          {g._isFirebaseSynced && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-[#00D69A]/15 text-[#00D69A] border border-[#00D69A]/35 text-[9px]">
                              SYNCED
                            </span>
                          )}
                        </div>
                        <div className="font-bold text-white text-xs sm:text-sm line-clamp-1">
                          {g.name}
                        </div>
                        <div className="text-[10px] text-[#B8B4C2]">
                          {media.gameEdition} • {g.releaseYear || 'TBA'}
                        </div>
                      </td>
                      <td className="py-2.5 px-4 hidden sm:table-cell font-mono text-[11px] text-[#B8B4C2]">
                        {media.externalGameId ? `${media.externalProvider} #${media.externalGameId}` : '—'}
                      </td>
                      <td className="py-2.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                            media.status === 'Verified'
                              ? 'bg-[#00D69A]/15 text-[#00D69A] border-[#00D69A]/40'
                              : media.status === 'Pending verification'
                              ? 'bg-[#A020F0]/20 text-[#C45AFF] border-[#C45AFF]/40'
                              : 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                          }`}
                        >
                          {media.status === 'Verified' ? (
                            <ShieldCheck className="w-3 h-3" />
                          ) : (
                            <ShieldAlert className="w-3 h-3" />
                          )}
                          <span>{media.status}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          onClick={() => {
                            sound.playClick();
                            setEditor(buildFormFromGame(g));
                            setBrokenFields({});
                            setFeedback(null);
                            setConfirmDelete(false);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0912] hover:bg-[#A020F0]/25 border border-[#38204F] hover:border-[#A020F0] text-[#C45AFF] hover:text-white font-bold text-[11px] cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {pageSize < filteredGames.length && (
            <div className="p-4 text-center border-t border-[#38204F]">
              <button
                onClick={() => setPageSize((p) => p + 40)}
                className="px-5 py-2 rounded-xl bg-[#0B0912] hover:border-[#A020F0] border border-[#38204F] text-[#C45AFF] hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Load More ({(filteredGames.length - pageSize).toLocaleString()} remaining)
              </button>
            </div>
          )}
        </div>

        {/* Editor Drawer / Card */}
        {editor && (
          <div className="xl:col-span-6 glass-panel rounded-2xl p-5 sm:p-6 border border-[#A020F0]/60 bg-[#100C18] space-y-5 shadow-[0_0_40px_rgba(160,32,240,0.18)]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#38204F]">
              <div>
                <div className="flex items-center gap-2 text-[#C45AFF] font-mono text-xs font-bold">
                  <Fingerprint className="w-4 h-4 text-[#00D69A]" />
                  <span>{editor.gameId}</span>
                  <span className="px-2 py-0.5 rounded bg-[#A020F0]/20 text-[#C45AFF] border border-[#A020F0]/40 text-[10px]">
                    {editor.isNew ? 'NEW GAME' : 'EDITING RECORD'}
                  </span>
                </div>
                <h2 className="font-display font-black text-xl text-white mt-1">
                  {editor.gameTitle || 'Add New Verified Game'}
                </h2>
              </div>

              <button
                onClick={() => {
                  setEditor(null);
                  setConfirmDelete(false);
                }}
                className="p-2 rounded-xl bg-[#0B0912] border border-[#38204F] hover:border-[#A020F0] text-[#B8B4C2] hover:text-white cursor-pointer"
                aria-label="Close editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Identity & Verification Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Exact Game Title *</label>
                <input
                  type="text"
                  value={editor.gameTitle}
                  onChange={(e) => setEditor({ ...editor, gameTitle: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Game Edition</label>
                <input
                  type="text"
                  value={editor.gameEdition}
                  onChange={(e) => setEditor({ ...editor, gameEdition: e.target.value })}
                  placeholder="Standard Edition / Remastered / GOTY"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>External Provider</label>
                <select
                  value={editor.externalProvider}
                  onChange={(e) =>
                    setEditor({
                      ...editor,
                      externalProvider: e.target.value as ExternalGameProvider,
                    })
                  }
                  className={inputClass}
                >
                  {PROVIDERS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Verified External Game ID</label>
                <input
                  type="text"
                  value={editor.externalGameId}
                  onChange={(e) => setEditor({ ...editor, externalGameId: e.target.value })}
                  placeholder="e.g. 271590 (Steam AppID)"
                  className={`${inputClass} font-mono`}
                />
              </div>

              <div>
                <label className={labelClass}>Developer *</label>
                <input
                  type="text"
                  value={editor.developer}
                  onChange={(e) => setEditor({ ...editor, developer: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Publisher *</label>
                <input
                  type="text"
                  value={editor.publisher}
                  onChange={(e) => setEditor({ ...editor, publisher: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Category</label>
                <select
                  value={editor.category}
                  onChange={(e) => setEditor({ ...editor, category: e.target.value })}
                  className={inputClass}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass}>Release Year</label>
                  <input
                    type="number"
                    min={1970}
                    max={2035}
                    value={editor.releaseYear}
                    onChange={(e) => setEditor({ ...editor, releaseYear: Number(e.target.value) })}
                    className={`${inputClass} font-mono`}
                  />
                </div>
                <div>
                  <label className={labelClass}>Release Date</label>
                  <input
                    type="text"
                    value={editor.releaseDate}
                    onChange={(e) => setEditor({ ...editor, releaseDate: e.target.value })}
                    placeholder="2024-05-15"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Pricing Label</label>
                <input
                  type="text"
                  value={editor.price}
                  onChange={(e) => setEditor({ ...editor, price: e.target.value })}
                  placeholder="Free to Play or $59.99"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass}>Price Tier</label>
                  <select
                    value={editor.priceType}
                    onChange={(e) =>
                      setEditor({
                        ...editor,
                        priceType: e.target.value as 'Free' | 'Paid' | 'Free to Play',
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Free to Play">Free to Play</option>
                    <option value="Paid">Paid</option>
                    <option value="Free">Free</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Rating (0–5)</label>
                  <input
                    type="number"
                    min={0}
                    max={5}
                    step={0.1}
                    value={editor.rating}
                    onChange={(e) => setEditor({ ...editor, rating: Number(e.target.value) })}
                    className={`${inputClass} font-mono`}
                  />
                </div>
              </div>
            </div>

            {/* Platforms Multi-Select */}
            <div>
              <label className={labelClass}>Supported Platforms *</label>
              <div className="flex flex-wrap gap-1.5">
                {allPlatformInfos.map((p) => {
                  const pName = p.name as Platform;
                  const active = editor.platforms.includes(pName);
                  return (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => {
                        const next = active
                          ? editor.platforms.filter((x) => x !== pName)
                          : [...editor.platforms, pName];
                        setEditor({ ...editor, platforms: next });
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#00D69A]/18 border-[#00D69A] text-[#00D69A]'
                          : 'bg-[#0B0912] border-[#38204F] text-[#B8B4C2] hover:text-white'
                      }`}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description & Links */}
            <div className="space-y-3">
              <div>
                <label className={labelClass}>Game Description</label>
                <textarea
                  rows={3}
                  value={editor.description}
                  onChange={(e) => setEditor({ ...editor, description: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Official Website URL</label>
                  <input
                    type="url"
                    value={editor.officialUrl}
                    onChange={(e) => setEditor({ ...editor, officialUrl: e.target.value })}
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Official Trailer URL</label>
                  <input
                    type="url"
                    value={editor.trailerUrl}
                    onChange={(e) => setEditor({ ...editor, trailerUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Artwork Manager: Cover, Logo, Screenshots */}
            <div className="p-4 rounded-2xl bg-[#0B0912] border border-[#38204F] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-[#00D69A]" />
                  <span>Official Pictures &amp; Manual Upload</span>
                </h3>
                <span className="text-[10px] text-[#B8B4C2]">Trusted CDNs or direct upload</span>
              </div>

              {/* Cover Picture */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white">Game Cover Picture</span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#A020F0]/20 hover:bg-[#A020F0]/35 border border-[#A020F0]/60 text-[#C45AFF] text-[10px] font-bold cursor-pointer transition-colors">
                      <Upload className="w-3 h-3" />
                      <span>Upload Cover</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, 'gameCover')}
                      />
                    </label>
                    {editor.gameCover && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditor({
                            ...editor,
                            gameCover: '',
                            imageVerificationStatus: 'Missing picture',
                          });
                          setBrokenFields((p) => ({ ...p, gameCover: false }));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-[10px] font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  value={
                    editor.gameCover.startsWith('data:image/')
                      ? '[Uploaded Compressed Image]'
                      : editor.gameCover
                  }
                  onChange={(e) => {
                    setEditor({ ...editor, gameCover: e.target.value });
                    setBrokenFields((p) => ({ ...p, gameCover: false }));
                  }}
                  placeholder="https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/.../header.jpg"
                  className={`${inputClass} font-mono text-[11px]`}
                />
                {editor.gameCover && (
                  <div className="relative aspect-[16/9] max-h-40 rounded-xl overflow-hidden border border-[#38204F] bg-[#050508]">
                    {brokenFields.gameCover ? (
                      <div className="w-full h-full flex flex-col items-center justify-center text-rose-400 text-xs gap-1 p-3">
                        <ShieldAlert className="w-5 h-5" />
                        <span>Broken cover URL detected — replace or remove.</span>
                      </div>
                    ) : (
                      <img
                        src={editor.gameCover}
                        alt="Cover preview"
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenFields((p) => ({ ...p, gameCover: true }))}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Game Logo */}
              <div className="space-y-2 pt-3 border-t border-[#38204F]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white">
                    Official Game Logo (PNG / WebP)
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#A020F0]/20 hover:bg-[#A020F0]/35 border border-[#A020F0]/60 text-[#C45AFF] text-[10px] font-bold cursor-pointer transition-colors">
                      <Upload className="w-3 h-3" />
                      <span>Upload Logo</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, 'gameLogo')}
                      />
                    </label>
                    {editor.gameLogo && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditor({ ...editor, gameLogo: '' });
                          setBrokenFields((p) => ({ ...p, gameLogo: false }));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-[10px] font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  value={
                    editor.gameLogo.startsWith('data:image/')
                      ? '[Uploaded Compressed Logo]'
                      : editor.gameLogo
                  }
                  onChange={(e) => {
                    setEditor({ ...editor, gameLogo: e.target.value });
                    setBrokenFields((p) => ({ ...p, gameLogo: false }));
                  }}
                  placeholder="https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/.../logo.png"
                  className={`${inputClass} font-mono text-[11px]`}
                />
                {editor.gameLogo && (
                  <div className="h-16 rounded-xl border border-[#38204F] bg-[#050508] p-2 flex items-center justify-center">
                    {brokenFields.gameLogo ? (
                      <span className="text-rose-400 text-xs">Broken logo URL detected</span>
                    ) : (
                      <img
                        src={editor.gameLogo}
                        alt="Logo preview"
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenFields((p) => ({ ...p, gameLogo: true }))}
                        className="max-h-full max-w-full object-contain"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Screenshots Gallery Manager */}
              <div className="space-y-2 pt-3 border-t border-[#38204F]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                    <Images className="w-3.5 h-3.5 text-[#00D69A]" />
                    <span>In-Game Screenshots ({editor.screenshots.length}/6)</span>
                  </span>
                  <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#00D69A]/15 hover:bg-[#00D69A]/25 border border-[#00D69A]/50 text-[#00D69A] text-[10px] font-bold cursor-pointer transition-colors">
                    <Upload className="w-3 h-3" />
                    <span>Upload Screenshot</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, 'screenshot')}
                    />
                  </label>
                </div>

                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newShotUrl}
                    onChange={(e) => setNewShotUrl(e.target.value)}
                    placeholder="Paste official screenshot URL..."
                    className={`${inputClass} flex-1 font-mono text-[11px]`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const trimmed = newShotUrl.trim();
                      if (!trimmed) return;
                      if (!isTrustedGameImageUrl(trimmed)) {
                        setFeedback({
                          type: 'error',
                          text: 'Screenshot URL must be from a trusted official source.',
                        });
                        return;
                      }
                      if (editor.screenshots.length >= 6) {
                        setFeedback({ type: 'error', text: 'Maximum 6 screenshots per game.' });
                        return;
                      }
                      setEditor({ ...editor, screenshots: [...editor.screenshots, trimmed] });
                      setNewShotUrl('');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#A020F0]/25 hover:bg-[#A020F0]/40 border border-[#A020F0]/60 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                {editor.screenshots.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {editor.screenshots.map((shot, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-video rounded-lg overflow-hidden border border-[#38204F] bg-[#050508] group"
                      >
                        <img
                          src={shot}
                          alt={`Screenshot ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditor({
                              ...editor,
                              screenshots: editor.screenshots.filter((_, i) => i !== idx),
                            })
                          }
                          className="absolute top-1 right-1 p-1 rounded bg-[#050508]/85 text-rose-400 hover:text-white cursor-pointer"
                          title="Remove screenshot"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Verification Status & Featured Toggle */}
            <div className="p-4 rounded-2xl bg-[#0B0912] border border-[#38204F] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className={labelClass}>Image Verification Status</label>
                  <select
                    value={editor.imageVerificationStatus}
                    onChange={(e) =>
                      setEditor({
                        ...editor,
                        imageVerificationStatus: e.target.value as ImageVerificationStatus,
                      })
                    }
                    className="w-full bg-[#050508] border border-[#00D69A]/50 rounded-xl px-3 py-2 text-xs font-bold text-[#00D69A] focus:outline-none focus:border-[#A020F0]"
                  >
                    {VERIFICATION_STATUSES.map((st) => (
                      <option key={st} value={st} className="bg-[#0B0912] text-white">
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2.5 pt-3 sm:pt-5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editor.featured}
                    onChange={(e) => setEditor({ ...editor, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#00D69A]"
                  />
                  <span className="text-xs font-bold text-white">Feature in Homepage Spotlight</span>
                </label>
              </div>
            </div>

            {/* Save & Delete Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {!editor.isNew && (
                <div className="flex items-center gap-2">
                  {confirmDelete ? (
                    <>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleDeleteOverride(editor.gameId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer disabled:opacity-50"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="px-3 py-2.5 rounded-xl bg-[#0B0912] border border-[#38204F] text-[#B8B4C2] text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Reset Firebase Override</span>
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl neon-glow-btn text-white font-black text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
              >
                {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{saving ? 'Saving to Firebase...' : 'Save Changes to Firebase'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
