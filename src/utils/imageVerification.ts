import { ExternalGameProvider, Game, ImageVerificationStatus } from '../types';

const FORBIDDEN_GAME_IMAGE_SUBSTRINGS = [
  'file_00000000597882118b306c857770d335_4938bbdf',
  'file_0000000095948211822e8e39c4408d95_5dafdfe4',
  'images.unsplash.com',
  'source.unsplash.com',
  'placeholder',
  'via.placeholder',
  'picsum.photos',
];

/**
 * Trusted official game media CDNs (Steam, IGDB, RAWG, PlayStation, Xbox, Nintendo, official publishers).
 */
export const TRUSTED_IMAGE_HOSTS = [
  'shared.cloudflare.steamstatic.com',
  'shared.fastly.steamstatic.com',
  'cdn.akamai.steamstatic.com',
  'cdn.cloudflare.steamstatic.com',
  'steamcdn-a.akamaihd.net',
  'images.igdb.com',
  'media.rawg.io',
  'image.api.playstation.com',
  'gmedia.playstation.com',
  'store-images.s-microsoft.com',
  'assets.xboxservices.com',
  'assets.nintendo.com',
  'cdn1.epicgames.com',
  'cdn2.unrealengine.com',
  'www.minecraft.net',
  'media-rockstargames-com.akamaized.net',
  'media.contentapi.ea.com',
  'blz-contentstack-images.akamaized.net',
  'cmsassets.rgpub.io',
  'staticctf.ubisoft.com',
];

/**
 * Checks whether an image URL is safe, authentic, and from a trusted official source or admin upload.
 */
export function isTrustedGameImageUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  const lower = trimmed.toLowerCase();
  for (const forbidden of FORBIDDEN_GAME_IMAGE_SUBSTRINGS) {
    if (lower.includes(forbidden)) return false;
  }

  // Allow admin-uploaded base64 images (validated as standard raster/webp formats, max ~600KB)
  if (lower.startsWith('data:image/')) {
    const validPrefix =
      lower.startsWith('data:image/jpeg;base64,') ||
      lower.startsWith('data:image/png;base64,') ||
      lower.startsWith('data:image/webp;base64,');
    return validPrefix && trimmed.length <= 650_000;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return TRUSTED_IMAGE_HOSTS.some(
      (allowed) => host === allowed || host.endsWith(`.${allowed}`)
    );
  } catch {
    return false;
  }
}

/**
 * Extracts a Steam AppID if the URL belongs to an official Steam CDN asset.
 */
export function extractSteamAppId(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(/\/steam\/apps\/(\d+)\//i);
  return match ? match[1] : null;
}

/**
 * Builds deterministic canonical gameId (e.g. SBG-00001) without inventing external IDs.
 */
export function getCanonicalGameId(game: Partial<Game>): string {
  if (game.gameId && typeof game.gameId === 'string' && game.gameId.trim()) {
    return game.gameId.trim();
  }
  const rawId = game.id ?? '0';
  if (typeof rawId === 'number' || /^\d+$/.test(String(rawId))) {
    return `SBG-${String(rawId).padStart(5, '0')}`;
  }
  const cleaned = String(rawId)
    .toUpperCase()
    .replace(/[^A-Z0-9_-]+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned.startsWith('SBG-') ? cleaned : `SBG-${cleaned}`;
}

/**
 * Infers edition label cleanly from title when not explicitly set.
 */
export function inferGameEdition(title: string, explicitEdition?: string): string {
  if (explicitEdition && explicitEdition.trim()) return explicitEdition.trim();
  const patterns: [RegExp, string][] = [
    [/remastered/i, 'Remastered'],
    [/definitive edition/i, 'Definitive Edition'],
    [/enhanced edition/i, 'Enhanced Edition'],
    [/game of the year|goty/i, 'Game of the Year Edition'],
    [/director['’]s cut/i, "Director's Cut"],
    [/deluxe edition/i, 'Deluxe Edition'],
    [/ultimate edition/i, 'Ultimate Edition'],
    [/gold edition/i, 'Gold Edition'],
    [/anniversary edition/i, 'Anniversary Edition'],
    [/complete edition/i, 'Complete Edition'],
    [/remake/i, 'Remake'],
  ];
  for (const [regex, label] of patterns) {
    if (regex.test(title)) return label;
  }
  return 'Standard Edition';
}

export interface VerifiedMediaResult {
  gameId: string;
  externalProvider: ExternalGameProvider;
  externalGameId: string | null;
  gameEdition: string;
  coverUrl: string;
  bannerUrl: string;
  logoUrl: string;
  iconUrl: string;
  screenshots: string[];
  status: ImageVerificationStatus;
  canDisplayCover: boolean;
  canDisplayLogo: boolean;
}

/**
 * Automatic Image Matching & Verification Workflow:
 * Game title -> Unique game ID -> Metadata verification -> Edition verification ->
 * Game cover -> Game logo -> Screenshots -> Database mapping -> Website display.
 */
export function verifyGameMedia(game: Game): VerifiedMediaResult {
  const gameId = getCanonicalGameId(game);
  const title = (game.gameTitle || game.name || game.title || '').trim();
  const gameEdition = inferGameEdition(title, game.gameEdition);

  const rawCover = game.gameCover || game.images?.poster || game.poster || '';
  const rawBanner = game.images?.banner || rawCover;
  const rawLogo = game.gameLogo || game.images?.logo || game.logo || '';
  const rawIcon = game.gameIcon || game.images?.icon || '';
  const rawScreenshots = Array.isArray(game.screenshots)
    ? game.screenshots
    : Array.isArray(game.images?.screenshots)
    ? game.images.screenshots
    : [];

  const explicitStatus = game.imageVerificationStatus;

  // Reject all imagery immediately if explicitly Rejected or missing required identity metadata
  if (explicitStatus === 'Rejected' || !title || !gameId) {
    return {
      gameId,
      externalProvider: game.externalProvider || 'None',
      externalGameId: game.externalGameId || null,
      gameEdition,
      coverUrl: '',
      bannerUrl: '',
      logoUrl: '',
      iconUrl: '',
      screenshots: [],
      status: 'Rejected',
      canDisplayCover: false,
      canDisplayLogo: false,
    };
  }

  // Validate external ID consistency when Steam CDN assets are used
  const coverSteamId = extractSteamAppId(rawCover);
  const logoSteamId = extractSteamAppId(rawLogo);
  const externalGameId =
    game.externalGameId ||
    (game.externalProvider === 'Steam' ? coverSteamId : coverSteamId) ||
    null;

  const externalProvider: ExternalGameProvider =
    game.externalProvider ||
    (coverSteamId ? 'Steam' : rawCover.includes('images.igdb.com') ? 'IGDB' : rawCover.includes('media.rawg.io') ? 'RAWG' : rawCover.startsWith('data:image/') ? 'Official' : 'None');

  // If externalGameId is a Steam ID, verify cover & logo match the exact same Steam AppID
  const coverMatchesId =
    !coverSteamId || !externalGameId || externalProvider !== 'Steam' || coverSteamId === externalGameId;
  const logoMatchesId =
    !logoSteamId || !externalGameId || externalProvider !== 'Steam' || logoSteamId === externalGameId;

  const trustedCover = isTrustedGameImageUrl(rawCover) && coverMatchesId ? rawCover : '';
  const trustedBanner = isTrustedGameImageUrl(rawBanner) && coverMatchesId ? rawBanner : trustedCover;
  const trustedLogo = isTrustedGameImageUrl(rawLogo) && logoMatchesId ? rawLogo : '';
  const trustedIcon = isTrustedGameImageUrl(rawIcon) && coverMatchesId ? rawIcon : trustedCover;
  const trustedScreenshots = rawScreenshots.filter((shot) => {
    if (!isTrustedGameImageUrl(shot)) return false;
    const shotSteamId = extractSteamAppId(shot);
    if (shotSteamId && externalGameId && externalProvider === 'Steam') {
      return shotSteamId === externalGameId;
    }
    return true;
  });

  // Determine canonical verification status
  let status: ImageVerificationStatus;
  if (!trustedCover) {
    status = 'Missing picture';
  } else if (explicitStatus === 'Pending verification') {
    status = 'Pending verification';
  } else if (explicitStatus === 'Verified') {
    status = 'Verified';
  } else if (externalGameId && externalProvider !== 'None') {
    status = 'Verified';
  } else {
    status = 'Pending verification';
  }

  // Strict rule: never display unverified pictures on the storefront
  const allowDisplay = status === 'Verified';

  return {
    gameId,
    externalProvider,
    externalGameId,
    gameEdition,
    coverUrl: allowDisplay ? trustedCover : '',
    bannerUrl: allowDisplay ? trustedBanner : '',
    logoUrl: allowDisplay ? trustedLogo : '',
    iconUrl: allowDisplay ? trustedIcon : '',
    screenshots: allowDisplay ? trustedScreenshots : [],
    status,
    canDisplayCover: allowDisplay && Boolean(trustedCover),
    canDisplayLogo: allowDisplay && Boolean(trustedLogo),
  };
}
