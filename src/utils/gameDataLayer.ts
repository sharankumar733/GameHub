import { Game, GameCategory, Platform, ImportValidationReport, ImportRecordValidation, ImportValidationError } from '../types';
import { allGames as initialRawGames } from '../data';
import { FirestoreGameDoc, mapFirestoreDocToGame, subscribeToFirebaseGames } from '../firebase';
import { getCanonicalGameId } from './imageVerification';

const STORAGE_KEY = 'gamehub_custom_imported_games';

// Helper to sanitize and normalize search keys
export const buildSearchKey = (game: Partial<Game>): string => {
  const parts = [
    game.gameId || '',
    game.externalGameId || '',
    game.name || game.gameTitle || game.title || '',
    game.gameEdition || '',
    game.category || '',
    (game.genres || []).join(' '),
    game.subcategory || '',
    game.developer || '',
    game.publisher || '',
    game.pricing?.price || '',
    game.pricing?.type || '',
    game.releaseYear || '',
    game.releaseDate || '',
    (game.tags || []).join(' '),
    (game.platforms || []).join(' '),
    game.description || ''
  ];
  return parts.join(' ').toLowerCase();
};

// URL validation helper
const isValidUrl = (url?: string | null): boolean => {
  if (!url || typeof url !== 'string' || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed === '#' || trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

// Slug generator
export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

class GameDataLayer {
  private masterGames: Game[] = [];
  private masterByGameId: Map<string, Game> = new Map();
  private firebaseOverrides: Map<string, FirestoreGameDoc> = new Map();
  private customGames: Game[] = [];
  private combinedGames: Game[] = [];
  private listeners: Set<() => void> = new Set();
  private unsubscribeFirebase: (() => void) | null = null;

  constructor() {
    this.init();
  }

  private init() {
    // 1. Process base catalog
    this.masterGames = initialRawGames.map((g) => {
      const canonicalId = getCanonicalGameId(g);
      const enriched: Game = {
        ...g,
        gameId: canonicalId,
        gameTitle: g.gameTitle || g.name,
        title: g.name,
        _searchKey: g._searchKey || buildSearchKey({ ...g, gameId: canonicalId }),
      };
      this.masterByGameId.set(canonicalId, enriched);
      return enriched;
    });

    // 2. Load custom imported games from localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          this.customGames = parsed.map((g) => {
            const canonicalId = getCanonicalGameId(g);
            return {
              ...g,
              gameId: canonicalId,
              _isCustomImport: true,
              _searchKey: buildSearchKey({ ...g, gameId: canonicalId }),
            };
          });
        }
      }
    } catch {
      this.customGames = [];
    }

    this.rebuildCombined();

    // 3. Subscribe to live Firestore /games updates (admin overrides + new games)
    try {
      this.unsubscribeFirebase = subscribeToFirebaseGames((records) => {
        this.firebaseOverrides.clear();
        for (const rec of records) {
          this.firebaseOverrides.set(rec.gameId, rec);
        }
        this.rebuildCombined();
      });
    } catch (e) {
      console.warn('Firebase live subscription deferred:', e);
    }
  }

  private rebuildCombined() {
    const seenGameIds = new Set<string>();
    const list: Game[] = [];

    // 1. Brand-new Firebase games not in master catalog come first
    for (const [gameId, docData] of this.firebaseOverrides.entries()) {
      if (!this.masterByGameId.has(gameId)) {
        const mapped = mapFirestoreDocToGame(docData);
        mapped._searchKey = buildSearchKey(mapped);
        seenGameIds.add(gameId);
        list.push(mapped);
      }
    }

    // 2. Local custom imported games
    for (const g of this.customGames) {
      const gid = getCanonicalGameId(g);
      if (!seenGameIds.has(gid)) {
        const override = this.firebaseOverrides.get(gid);
        const finalGame = override ? mapFirestoreDocToGame(override, g) : g;
        finalGame._searchKey = buildSearchKey(finalGame);
        seenGameIds.add(gid);
        list.push(finalGame);
      }
    }

    // 3. Master catalog (with Firebase admin overrides applied in-place)
    for (const g of this.masterGames) {
      const gid = getCanonicalGameId(g);
      if (!seenGameIds.has(gid)) {
        const override = this.firebaseOverrides.get(gid);
        const finalGame = override ? mapFirestoreDocToGame(override, g) : g;
        if (override) {
          finalGame._searchKey = buildSearchKey(finalGame);
        }
        seenGameIds.add(gid);
        list.push(finalGame);
      }
    }

    this.combinedGames = list;
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public getAllGames(): Game[] {
    return this.combinedGames;
  }

  public getCustomGames(): Game[] {
    return this.customGames;
  }

  public getGameById(id: number | string): Game | undefined {
    return this.combinedGames.find((g) => String(g.id) === String(id) || g.gameId === String(id));
  }

  public getGameBySlug(slug: string): Game | undefined {
    return this.combinedGames.find((g) => g.slug === slug || slugify(g.name || g.title || '') === slug);
  }

  // Smart Similarity Algorithm ("YOU MAY ALSO LIKE")
  public getRelatedGames(game: Game, limit = 6): Game[] {
    const targetCat = String(game.category || '').toLowerCase();
    const targetDev = String(game.developer || '').toLowerCase();
    const targetTags = new Set((game.tags || []).map((t) => t.toLowerCase()));
    const targetPlatforms = new Set((game.platforms || []).map((p) => p.toLowerCase()));

    const candidates = this.combinedGames
      .filter((g) => String(g.id) !== String(game.id))
      .map((candidate) => {
        let score = 0;
        const cCat = String(candidate.category || '').toLowerCase();
        const cDev = String(candidate.developer || '').toLowerCase();

        // Matching primary category: +5
        if (cCat === targetCat) score += 5;

        // Matching developer: +4
        if (targetDev && cDev && cDev === targetDev) score += 4;

        // Shared tags: +2 per tag
        if (candidate.tags) {
          for (const t of candidate.tags) {
            if (targetTags.has(t.toLowerCase())) score += 2;
          }
        }

        // Shared platforms: +1 per platform
        if (candidate.platforms) {
          for (const p of candidate.platforms) {
            if (targetPlatforms.has(p.toLowerCase())) score += 1;
          }
        }

        // Slight boost for rating
        score += (candidate.rating || 4.0) * 0.5;

        return { game: candidate, score };
      });

    candidates.sort((a, b) => b.score - a.score);
    return candidates.slice(0, limit).map((c) => c.game);
  }

  // Parse CSV data safely with quote handling
  public parseCSV(csvText: string): Record<string, string>[] {
    const lines = csvText.split(/\r?\n/).filter((line) => line.trim().length > 0);
    if (lines.length < 2) return [];

    const parseLine = (line: string): string[] => {
      const result: string[] = [];
      let inQuotes = false;
      let buffer = '';

      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
          if (inQuotes && line[i + 1] === '"') {
            buffer += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === ',' && !inQuotes) {
          result.push(buffer.trim());
          buffer = '';
        } else {
          buffer += char;
        }
      }
      result.push(buffer.trim());
      return result;
    };

    const headers = parseLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
    const rows: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = parseLine(lines[i]);
      if (values.length === 0 || values.every((v) => !v)) continue;
      const rowObj: Record<string, string> = {};
      headers.forEach((h, idx) => {
        rowObj[h] = values[idx] || '';
      });
      rows.push(rowObj);
    }

    return rows;
  }

  // Transform loose JSON/CSV raw objects to structured Game record
  public transformRawToGame(raw: Record<string, unknown>, rowNumber: number): Game {
    const title = String(raw.title || raw.name || raw.gamename || '').trim();
    const slug = String(raw.slug || slugify(title) || `game-${Date.now()}-${rowNumber}`);
    const id = raw.id ? (isNaN(Number(raw.id)) ? String(raw.id) : Number(raw.id)) : `custom-${Date.now()}-${rowNumber}`;
    
    // Category / Genres
    let category = String(raw.category || raw.genre || raw.genres || 'Action').trim();
    let genresList: string[] = [];
    if (Array.isArray(raw.genres)) {
      genresList = raw.genres.map((g) => String(g).trim());
    } else if (typeof raw.genres === 'string' && raw.genres.includes(',')) {
      genresList = raw.genres.split(',').map((g) => g.trim());
    } else if (category) {
      genresList = [category];
    }
    if (genresList.length > 0 && !category) {
      category = genresList[0];
    }

    // Platforms
    let platforms: Platform[] = ['PC'];
    if (Array.isArray(raw.platforms)) {
      platforms = raw.platforms as Platform[];
    } else if (typeof raw.platforms === 'string') {
      platforms = raw.platforms.split(',').map((p) => p.trim()) as Platform[];
    }

    // Images
    const posterUrl = String(raw.poster || raw.posterurl || (raw.images as { poster?: string })?.poster || '');
    const logoUrl = String(raw.logo || raw.logourl || (raw.images as { logo?: string })?.logo || '');
    const bannerUrl = String(raw.banner || raw.bannerurl || posterUrl);
    const iconUrl = String(raw.icon || logoUrl || posterUrl);

    // Stores
    const officialUrl = String(raw.officialUrl || raw.officialurl || raw.website || (raw.stores as { officialWebsite?: string })?.officialWebsite || '');
    const steamUrl = String(raw.steam || (raw.stores as { steam?: string })?.steam || '');
    const epicUrl = String(raw.epicGames || raw.epic || (raw.stores as { epicGames?: string })?.epicGames || '');
    const googlePlayUrl = String(raw.googlePlay || (raw.stores as { googlePlay?: string })?.googlePlay || '');
    const appStoreUrl = String(raw.appStore || (raw.stores as { appStore?: string })?.appStore || '');
    const playStationUrl = String(raw.playStation || (raw.stores as { playStation?: string })?.playStation || '');
    const xboxUrl = String(raw.xbox || (raw.stores as { xbox?: string })?.xbox || '');
    const nintendoUrl = String(raw.nintendo || (raw.stores as { nintendo?: string })?.nintendo || '');

    // Pricing
    const priceStr = String(raw.price || (raw.pricing as { price?: string })?.price || 'Free to Play').trim();
    const isPaid = priceStr.toLowerCase().includes('$') || priceStr.toLowerCase().includes('€') || priceStr.toLowerCase().includes('paid');
    const priceType = isPaid ? 'Paid' : 'Free to Play';

    // Tags
    let tagsList: string[] = [];
    if (Array.isArray(raw.tags)) {
      tagsList = raw.tags.map((t) => String(t).trim());
    } else if (typeof raw.tags === 'string') {
      tagsList = raw.tags.split(',').map((t) => t.trim());
    }

    const ratingVal = typeof raw.rating === 'number' ? raw.rating : (parseFloat(String(raw.rating)) || 4.5);
    const releaseYearVal = raw.releaseYear ? parseInt(String(raw.releaseYear)) : (raw.releaseDate ? parseInt(String(raw.releaseDate).slice(0, 4)) : new Date().getFullYear());

    const game: Game = {
      id,
      name: title,
      title,
      slug,
      category: (category as GameCategory) || 'Action',
      genres: genresList,
      subcategory: String(raw.subcategory || genresList[1] || 'General').trim(),
      description: String(raw.description || `${title} is an acclaimed game with engaging gameplay and active community.`).trim(),
      developer: String(raw.developer || 'Game Studio').trim(),
      publisher: String(raw.publisher || raw.developer || 'Publisher').trim(),
      rating: Math.min(5.0, Math.max(1.0, ratingVal)),
      reviewCount: typeof raw.reviewCount === 'number' ? raw.reviewCount : (parseInt(String(raw.reviewCount)) || 1000),
      ratingSource: String(raw.ratingSource || 'Verified Players'),
      ageRating: String(raw.ageRating || 'Everyone 10+'),
      releaseDate: String(raw.releaseDate || `${releaseYearVal}-01-01`),
      releaseYear: isNaN(releaseYearVal) ? 2024 : releaseYearVal,
      pricing: {
        type: priceType,
        price: priceStr || (isPaid ? '$19.99' : 'Free to Play')
      },
      platforms: platforms.length > 0 ? platforms : ['PC'],
      stores: {
        officialWebsite: officialUrl || null,
        steam: steamUrl || null,
        epicGames: epicUrl || null,
        googlePlay: googlePlayUrl || null,
        appStore: appStoreUrl || null,
        playStation: playStationUrl || null,
        xbox: xboxUrl || null,
        nintendo: nintendoUrl || null
      },
      images: {
        poster: posterUrl,
        logo: logoUrl,
        banner: bannerUrl,
        icon: iconUrl,
        screenshots: Array.isArray(raw.screenshots) ? (raw.screenshots as string[]) : []
      },
      poster: posterUrl,
      logo: logoUrl,
      officialUrl: officialUrl || null || undefined,
      trailerUrl: String(raw.trailerUrl || raw.trailer || '') || undefined,
      featured: Boolean(raw.featured),
      popular: Boolean(raw.popular ?? true),
      trending: Boolean(raw.trending ?? false),
      tags: tagsList.length > 0 ? tagsList : [category, 'Single Player'],
      createdAt: String(raw.createdAt || new Date().toISOString()),
      updatedAt: String(raw.updatedAt || new Date().toISOString()),
      _isCustomImport: true
    };

    game._searchKey = buildSearchKey(game);
    return game;
  }

  // Phase 5 Data Validation Engine
  public validateImportBatch(rawList: unknown[]): ImportValidationReport {
    const records: ImportRecordValidation[] = [];
    const seenNames = new Set<string>();
    const seenSlugs = new Set<string>();
    const seenIds = new Set<string | number>();

    // Index existing catalog for fast duplicate check
    for (const g of this.combinedGames) {
      seenNames.add(g.name.toLowerCase().trim());
      seenSlugs.add(g.slug.toLowerCase().trim());
      seenIds.add(String(g.id));
    }

    let validCount = 0;
    let missingPosterCount = 0;
    let missingOfficialUrlCount = 0;
    let duplicateCount = 0;
    let invalidUrlCount = 0;
    let invalidImageCount = 0;

    rawList.forEach((rawItem, idx) => {
      const rowNumber = idx + 1;
      const errors: ImportValidationError[] = [];
      const warnings: ImportValidationError[] = [];

      if (!rawItem || typeof rawItem !== 'object') {
        records.push({
          rowNumber,
          raw: rawItem,
          isValid: false,
          errors: [{ field: 'root', message: 'Record is not a valid object', severity: 'error' }],
          warnings: []
        });
        return;
      }

      const raw = rawItem as Record<string, unknown>;
      const title = String(raw.title || raw.name || raw.gamename || '').trim();

      // 1. Validate Title
      if (!title || title.length < 2) {
        errors.push({ field: 'title', message: 'Game title/name is missing or too short', severity: 'error' });
      }

      // 2. Duplicate Detection
      const normalizedTitle = title.toLowerCase();
      const slug = String(raw.slug || slugify(title)).toLowerCase();
      const id = String(raw.id || `custom-${rowNumber}`);

      if (seenNames.has(normalizedTitle) || seenSlugs.has(slug) || seenIds.has(id)) {
        errors.push({ field: 'duplicate', message: `Duplicate game found in dataset ("${title}")`, severity: 'error' });
        duplicateCount++;
      } else {
        seenNames.add(normalizedTitle);
        seenSlugs.add(slug);
        seenIds.add(id);
      }

      // 3. Image URL Validation
      const poster = String(raw.poster || raw.posterurl || (raw.images as { poster?: string })?.poster || '').trim();
      if (!poster) {
        warnings.push({ field: 'poster', message: 'Missing poster artwork (will use GameHub neon fallback)', severity: 'warning' });
        missingPosterCount++;
      } else if (!isValidUrl(poster)) {
        errors.push({ field: 'poster', message: 'Poster URL is malformed or invalid', severity: 'error' });
        invalidImageCount++;
      }

      const logo = String(raw.logo || raw.logourl || (raw.images as { logo?: string })?.logo || '').trim();
      if (logo && !isValidUrl(logo)) {
        warnings.push({ field: 'logo', message: 'Logo URL is malformed (will display styled title text)', severity: 'warning' });
      }

      // 4. Official Link Validation
      const officialUrl = String(raw.officialUrl || raw.officialurl || raw.website || (raw.stores as { officialWebsite?: string })?.officialWebsite || '').trim();
      if (!officialUrl) {
        warnings.push({ field: 'officialUrl', message: 'No direct official website link provided', severity: 'warning' });
        missingOfficialUrlCount++;
      } else if (!isValidUrl(officialUrl)) {
        errors.push({ field: 'officialUrl', message: 'Official URL format is invalid', severity: 'error' });
        invalidUrlCount++;
      }

      const isValid = errors.length === 0;
      if (isValid) validCount++;

      const gameRecord = this.transformRawToGame(raw, rowNumber);

      records.push({
        rowNumber,
        raw,
        game: gameRecord,
        isValid,
        errors,
        warnings
      });
    });

    return {
      totalRecords: rawList.length,
      validCount,
      missingPosterCount,
      missingOfficialUrlCount,
      duplicateCount,
      invalidUrlCount,
      invalidImageCount,
      records
    };
  }

  // Commit valid imported records to active database and localStorage
  public commitImportedGames(gamesToAdd: Game[]): { addedCount: number; totalCount: number } {
    if (!gamesToAdd.length) return { addedCount: 0, totalCount: this.combinedGames.length };

    const existingMap = new Map<string, Game>();
    for (const g of this.customGames) {
      existingMap.set(String(g.id), g);
    }

    let added = 0;
    for (const g of gamesToAdd) {
      existingMap.set(String(g.id), {
        ...g,
        _isCustomImport: true,
        _searchKey: buildSearchKey(g)
      });
      added++;
    }

    this.customGames = Array.from(existingMap.values());

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.customGames));
    } catch (e) {
      console.warn('localStorage quota exceeded, retaining in-memory only', e);
    }

    this.rebuildCombined();
    return { addedCount: added, totalCount: this.combinedGames.length };
  }

  // Clear user imported data
  public clearCustomGames() {
    this.customGames = [];
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    this.rebuildCombined();
  }

  // Export current dataset to JSON string
  public exportAsJSON(): string {
    return JSON.stringify(this.combinedGames, null, 2);
  }

  // Export current dataset to CSV string
  public exportAsCSV(): string {
    const headers = [
      'id',
      'title',
      'slug',
      'category',
      'developer',
      'publisher',
      'releaseYear',
      'rating',
      'price',
      'platforms',
      'poster',
      'logo',
      'officialUrl',
      'tags',
      'description'
    ];

    const rows = this.combinedGames.map((g) => {
      const escape = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
      return [
        escape(g.id),
        escape(g.name || g.title),
        escape(g.slug),
        escape(g.category),
        escape(g.developer),
        escape(g.publisher),
        escape(g.releaseYear),
        escape(g.rating),
        escape(g.pricing.price),
        escape(g.platforms.join(', ')),
        escape(g.images?.poster || g.poster || ''),
        escape(g.images?.logo || g.logo || ''),
        escape(g.stores?.officialWebsite || g.officialUrl || ''),
        escape(g.tags.join(', ')),
        escape(g.description)
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }
}

export const gameDataLayer = new GameDataLayer();
