import { Game } from '../types';
import { categories } from './categories';
import { platforms } from './platforms';
import { gamesPart1 } from './gamesPart1';
import { gamesPart2 } from './gamesPart2';
import { gamesPart3 } from './gamesPart3';
import { gamesPart4 } from './gamesPart4';
import { gamesPart5 } from './gamesPart5';
import { gamesPart6 } from './gamesPart6';
import { gamesPart7 } from './gamesPart7';
import { gamesPart8 } from './gamesPart8';
import { gamesPart9 } from './gamesPart9';
import { gamesPart10 } from './gamesPart10';
import { generate11kGames } from './gamesCatalog11k';
import { verifiedMediaMap } from './verifiedMediaMap';
import { getCanonicalGameId, inferGameEdition } from '../utils/imageVerification';

export { categories, platforms };

const curatedGames: Game[] = [
  ...gamesPart1,
  ...gamesPart2,
  ...gamesPart3,
  ...gamesPart4,
  ...gamesPart5,
  ...gamesPart6,
  ...gamesPart7,
  ...gamesPart8,
  ...gamesPart9,
  ...gamesPart10,
];

const generatedCatalog: Game[] = generate11kGames(curatedGames.length + 1, 11000);

const rawGames: Game[] = [...curatedGames, ...generatedCatalog];

// Attach canonical gameId, edition, verified official screenshots, and precomputed search key
export const allGames: Game[] = rawGames.map((game) => {
  const canonicalGameId = getCanonicalGameId(game);
  const mediaEntry = verifiedMediaMap[canonicalGameId];
  const screenshots =
    mediaEntry && mediaEntry.screenshots.length > 0
      ? mediaEntry.screenshots
      : game.screenshots || game.images?.screenshots || [];
  const gameTitle = game.gameTitle || game.name;
  const gameEdition = inferGameEdition(gameTitle, game.gameEdition);
  const releaseDate = game.releaseDate || mediaEntry?.releaseDate || (game.releaseYear ? `${game.releaseYear}-01-01` : undefined);
  const externalGameId = game.externalGameId ?? mediaEntry?.steamAppId ?? null;
  const externalProvider = game.externalProvider || (externalGameId ? 'Steam' : 'None');

  const searchIndex = `${canonicalGameId} ${externalGameId || ''} ${gameTitle} ${gameEdition} ${game.category} ${game.subcategory || ''} ${game.developer || ''} ${game.publisher || ''} ${game.pricing?.price || ''} ${game.pricing?.type || ''} ${game.releaseYear || ''} ${(game.tags || []).join(' ')} ${(game.platforms || []).join(' ')}`.toLowerCase();

  return {
    ...game,
    gameId: canonicalGameId,
    gameTitle,
    title: gameTitle,
    gameEdition,
    externalProvider,
    externalGameId,
    releaseDate,
    platform: game.platforms,
    screenshots,
    images: {
      ...game.images,
      screenshots,
    },
    _searchKey: searchIndex,
  };
});

export const getGameById = (id: number | string): Game | undefined => {
  return allGames.find((g) => String(g.id) === String(id) || g.gameId === String(id));
};

export const getGameBySlug = (slug: string): Game | undefined => {
  return allGames.find((g) => g.slug === slug);
};

export const getGamesByCategory = (category: string): Game[] => {
  if (category === 'All') return allGames;
  return allGames.filter((g) => g.category === category);
};

export const getFeaturedGames = (): Game[] => {
  return allGames.filter(
    (g) => g.featured && g.imageVerificationStatus === 'Verified' && Boolean(g.gameCover || g.images?.poster)
  );
};

export const getPopularGames = (): Game[] => {
  return allGames.filter((g) => g.popular);
};

export const getTop100Games = (): Game[] => {
  return [...allGames].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, 100);
};

export const getTopGames = (limit = 1000): Game[] => {
  return [...allGames].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, limit);
};
