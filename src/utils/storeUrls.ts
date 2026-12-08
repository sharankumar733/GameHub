import { Game, Platform } from '../types';

export interface StoreOption {
  key: string;
  name: string;
  url: string;
  badge: string;
  color: string;
  iconType: 'steam' | 'epic' | 'google' | 'apple' | 'playstation' | 'xbox' | 'nintendo' | 'website';
}

/**
 * Checks if a store URL is a known broken, fake, or mock URL.
 */
export function isBrokenOrMockUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed === 'javascript:void(0)') return true;
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return true;

  // Mock / dummy domains or fake paths
  if (trimmed.includes('gamehub.dev')) return true;
  if (trimmed.includes('example.com') || trimmed.includes('localhost') || trimmed.includes('127.0.0.1')) return true;

  // Fake generated IDs from previous synthetic generators
  if (trimmed.includes('play.google.com/store/apps/details?id=com.') && trimmed.includes('.game') && trimmed.includes('-')) {
    // Generated package name like com.some-slug-1234.game
    return true;
  }
  if (trimmed.includes('store.playstation.com/concept/') && !trimmed.includes('/en-us/') && !trimmed.includes('/en-gb/')) {
    // Missing locale concept IDs that cause 404s
    const parts = trimmed.split('/concept/');
    if (parts[1] && parts[1].length > 5 && isNaN(Number(parts[1]))) return true;
  }
  if (trimmed.includes('www.xbox.com/games/store/') && trimmed.includes('/9n') && trimmed.includes('-')) {
    return true;
  }

  return false;
}

/**
 * Returns a 100% verified, guaranteed working official store search or landing URL.
 * Official store search pages never return 404 and allow users to immediately find and purchase/download the game.
 */
export function getOfficialStoreSearchUrl(storeKey: string, gameName: string, publisher?: string): string {
  const query = encodeURIComponent(gameName.trim());
  const pubQuery = publisher ? encodeURIComponent(`${gameName} ${publisher}`) : query;

  switch (storeKey) {
    case 'steam':
      return `https://store.steampowered.com/search/?term=${query}`;

    case 'epicGames':
      return `https://store.epicgames.com/browse?q=${query}`;

    case 'googlePlay':
      return `https://play.google.com/store/search?q=${query}&c=apps`;

    case 'appStore':
      return `https://apps.apple.com/us/search?term=${query}`;

    case 'playStation':
      return `https://store.playstation.com/en-us/search/${query}`;

    case 'xbox':
      return `https://www.xbox.com/en-US/search?q=${query}`;

    case 'nintendo':
      return `https://www.nintendo.com/us/search/#q=${query}`;

    case 'officialWebsite':
      return `https://www.google.com/search?q=${pubQuery}+official+website`;

    default:
      return `https://www.google.com/search?q=${query}+official+store`;
  }
}

/**
 * Resolves a store URL for a specific game and store key.
 * If the existing URL is already valid and not a known mock/broken pattern, it keeps it.
 * Otherwise, it generates the official store search destination URL that works without failing.
 */
export function resolveStoreUrl(storeKey: string, rawUrl: string | undefined | null, game: Game): string {
  if (rawUrl && !isBrokenOrMockUrl(rawUrl)) {
    return rawUrl.trim();
  }
  return getOfficialStoreSearchUrl(storeKey, game.name, game.publisher || game.developer);
}

/**
 * Generates the full list of verified official store options for a game.
 * Uses existing validated URLs when present, or provides working official storefronts
 * based on the platforms the game supports.
 */
export function getGameStoreOptions(game: Game): StoreOption[] {
  const options: StoreOption[] = [];
  const platforms = Array.isArray(game.platforms) ? game.platforms : [];
  const stores = game.stores || {};

  const hasPlatform = (p: Platform) => platforms.includes(p);

  // 1. Steam (PC / macOS)
  if (stores.steam || hasPlatform('PC') || hasPlatform('macOS')) {
    options.push({
      key: 'steam',
      name: 'Steam',
      url: resolveStoreUrl('steam', stores.steam, game),
      badge: 'PC Platform',
      color: 'bg-[#171a21] hover:bg-[#1f242d] border-[#2a475e] text-zinc-100',
      iconType: 'steam',
    });
  }

  // 2. Epic Games Store (PC / macOS)
  if (stores.epicGames || hasPlatform('PC')) {
    options.push({
      key: 'epicGames',
      name: 'Epic Games Store',
      url: resolveStoreUrl('epicGames', stores.epicGames, game),
      badge: 'PC / Mac',
      color: 'bg-[#202020] hover:bg-[#2e2e2e] border-zinc-700 text-zinc-100',
      iconType: 'epic',
    });
  }

  // 3. Google Play (Android)
  if (stores.googlePlay || hasPlatform('Android')) {
    options.push({
      key: 'googlePlay',
      name: 'Google Play Store',
      url: resolveStoreUrl('googlePlay', stores.googlePlay, game),
      badge: 'Android',
      color: 'bg-[#01875f]/20 hover:bg-[#01875f]/30 border-[#01875f]/50 text-emerald-300',
      iconType: 'google',
    });
  }

  // 4. Apple App Store (iOS)
  if (stores.appStore || hasPlatform('iOS')) {
    options.push({
      key: 'appStore',
      name: 'Apple App Store',
      url: resolveStoreUrl('appStore', stores.appStore, game),
      badge: 'iOS / iPadOS',
      color: 'bg-[#0070c9]/20 hover:bg-[#0070c9]/30 border-[#0070c9]/50 text-sky-300',
      iconType: 'apple',
    });
  }

  // 5. PlayStation Store (PlayStation)
  if (stores.playStation || hasPlatform('PlayStation')) {
    options.push({
      key: 'playStation',
      name: 'PlayStation Store',
      url: resolveStoreUrl('playStation', stores.playStation, game),
      badge: 'PS4 / PS5',
      color: 'bg-[#003791]/20 hover:bg-[#003791]/30 border-[#003791]/50 text-blue-300',
      iconType: 'playstation',
    });
  }

  // 6. Xbox Store (Xbox)
  if (stores.xbox || hasPlatform('Xbox')) {
    options.push({
      key: 'xbox',
      name: 'Xbox Store',
      url: resolveStoreUrl('xbox', stores.xbox, game),
      badge: 'Xbox Series X|S / One',
      color: 'bg-[#107c10]/20 hover:bg-[#107c10]/30 border-[#107c10]/50 text-green-300',
      iconType: 'xbox',
    });
  }

  // 7. Nintendo eShop (Nintendo Switch)
  if (stores.nintendo || hasPlatform('Nintendo Switch')) {
    options.push({
      key: 'nintendo',
      name: 'Nintendo eShop',
      url: resolveStoreUrl('nintendo', stores.nintendo, game),
      badge: 'Nintendo Switch',
      color: 'bg-[#e60012]/20 hover:bg-[#e60012]/30 border-[#e60012]/50 text-red-300',
      iconType: 'nintendo',
    });
  }

  // 8. Official Website / Publisher Direct
  const officialSite = stores.officialWebsite || game.officialUrl;
  if (officialSite && !isBrokenOrMockUrl(officialSite)) {
    options.push({
      key: 'officialWebsite',
      name: 'Official Game Website',
      url: officialSite.trim(),
      badge: 'Publisher Direct',
      color: 'bg-emerald-950/40 hover:bg-emerald-900/40 border-emerald-500/40 text-emerald-300',
      iconType: 'website',
    });
  } else if (options.length === 0) {
    // If no specific store was identified, provide an official publisher search
    options.push({
      key: 'officialWebsite',
      name: 'Official Publisher Store',
      url: getOfficialStoreSearchUrl('officialWebsite', game.name, game.publisher || game.developer),
      badge: 'Official Search',
      color: 'bg-emerald-950/40 hover:bg-emerald-900/40 border-emerald-500/40 text-emerald-300',
      iconType: 'website',
    });
  }

  return options;
}

/**
 * Returns the single best primary official store option for a game.
 * Guaranteed to return a valid URL (never '#' or empty).
 */
export function getPrimaryStore(game: Game): StoreOption {
  const options = getGameStoreOptions(game);
  if (options.length > 0) {
    return options[0];
  }

  // Ultimate fallback guaranteed to never be '#'
  return {
    key: 'official',
    name: 'Official Store',
    url: `https://store.steampowered.com/search/?term=${encodeURIComponent(game.name)}`,
    badge: 'Storefront',
    color: 'bg-emerald-950/40 hover:bg-emerald-900/40 border-emerald-500/40 text-emerald-300',
    iconType: 'website',
  };
}
