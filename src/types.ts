export type Platform =
  | 'Android'
  | 'iOS'
  | 'PC'
  | 'PlayStation'
  | 'Xbox'
  | 'Nintendo Switch'
  | 'macOS'
  | 'VR'
  | 'Web';

export type GameCategory =
  | 'Battle Royale'
  | 'FPS / Shooting'
  | 'Shooter'
  | 'Open World'
  | 'Racing'
  | 'Endless Runner'
  | 'Arcade'
  | 'Sports'
  | 'Cricket'
  | 'Fighting'
  | 'RPG'
  | 'Adventure'
  | 'Strategy'
  | 'Puzzle'
  | 'Sandbox'
  | 'Horror'
  | 'Casual'
  | 'Multiplayer'
  | 'Co-op'
  | 'Indie'
  | 'Competitive'
  | 'Simulation';

export interface GamePricing {
  type: 'Free' | 'Paid' | 'Free to Play';
  price: string;
  currency?: string | null;
}

export interface GameStores {
  googlePlay?: string | null;
  appStore?: string | null;
  steam?: string | null;
  epicGames?: string | null;
  playStation?: string | null;
  xbox?: string | null;
  nintendo?: string | null;
  officialWebsite?: string | null;
  [key: string]: string | null | undefined;
}

export type ImageVerificationStatus =
  | 'Verified'
  | 'Pending verification'
  | 'Rejected'
  | 'Missing picture';

export type ExternalGameProvider = 'Steam' | 'IGDB' | 'RAWG' | 'Official' | 'None';

export interface GameImages {
  logo: string;
  icon: string;
  poster: string;
  banner: string;
  screenshots?: string[];
}

export interface Game {
  id: number | string;
  gameId?: string; // Canonical unique database ID (e.g. SBG-00001)
  externalProvider?: ExternalGameProvider;
  externalGameId?: string | null;
  name: string;
  gameTitle?: string;
  title?: string; // Phase 2 alias
  gameEdition?: string;
  slug: string;
  category: GameCategory | string;
  genres?: string[]; // Phase 2 multi-genre support
  subcategory: string;
  description: string;
  developer: string;
  publisher: string;
  releaseDate?: string;
  releaseYear?: number;
  rating: number;
  reviewCount: number;
  ratingSource: string;
  ageRating: string;
  pricing: GamePricing;
  platforms: Platform[];
  platform?: Platform[]; // Database alias for platforms
  stores: GameStores;
  images: GameImages;
  gameCover?: string;
  gameLogo?: string;
  gameIcon?: string;
  poster?: string; // Shortcut for direct schema
  logo?: string; // Shortcut for direct schema
  officialUrl?: string; // Shortcut for primary official destination
  trailerUrl?: string;
  screenshots?: string[];
  imageVerificationStatus?: ImageVerificationStatus;
  featured: boolean;
  popular: boolean;
  trending?: boolean;
  tags: string[];
  createdAt?: string;
  updatedAt?: string;
  updatedBy?: string;
  _searchKey?: string;
  _isCustomImport?: boolean;
  _isFirebaseSynced?: boolean;
}

export type PricingFilter = 'All' | 'Free to Play' | 'Paid' | 'Free' | 'Under $15' | 'Under $30' | '$30+';

export type SortOption =
  | 'popular'
  | 'trending'
  | 'rating'
  | 'rating-desc'
  | 'rating-asc'
  | 'name-asc'
  | 'name-desc'
  | 'release-newest'
  | 'release-oldest'
  | 'newest';

export interface FilterState {
  category: GameCategory | 'All';
  platform: Platform | 'All';
  pricing: PricingFilter;
  sortBy: SortOption;
  searchQuery: string;
  minRating?: number;
  yearRange?: [number, number];
  featureTag?: 'All' | 'Multiplayer' | 'Co-op' | 'Single Player' | 'Open World' | 'VR' | 'Indie';
}

export interface CategoryInfo {
  id: string;
  name: GameCategory | string;
  slug: string;
  icon: string;
  description: string;
  bannerGradient?: string;
  count: number;
  gameCount?: number;
}

export interface PlatformInfo {
  id: string;
  name: Platform | string;
  slug: string;
  icon: string;
  storeName: string;
  description: string;
}

// Data Importer & Validator Interfaces (Phase 4 & 5)
export interface ImportValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ImportRecordValidation {
  rowNumber: number;
  raw: unknown;
  game?: Game;
  isValid: boolean;
  errors: ImportValidationError[];
  warnings: ImportValidationError[];
}

export interface ImportValidationReport {
  totalRecords: number;
  validCount: number;
  missingPosterCount: number;
  missingOfficialUrlCount: number;
  duplicateCount: number;
  invalidUrlCount: number;
  invalidImageCount: number;
  records: ImportRecordValidation[];
}
