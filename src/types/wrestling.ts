export type Division = 'Heavyweight' | 'Cruiserweight' | 'Women' | 'Tag Team';
export type Alignment = 'Face' | 'Heel' | 'Tweener';

export interface WrestlerStats {
  striking: number;
  grappling: number;
  submission: number;
  durability: number;
  agility: number;
  charisma: number;
}

export interface Wrestler {
  id: string;
  name: string;
  nickname: string;
  overallRating: number;
  weightClass: string;
  division: Division;
  height: string;
  weight: string;
  hometown: string;
  alignment: Alignment;
  finisher: string;
  signatureMove: string;
  careerWins: number;
  careerLosses: number;
  championshipStatus: string | null;
  championshipBelt?: string;
  image: string;
  portraitLarge: string;
  stats: WrestlerStats;
  bio: string;
  themeSong: string;
  isUnlocked: boolean;
}

export interface Championship {
  id: string;
  name: string;
  brand: string;
  currentHolderId: string;
  holderName: string;
  holderImage: string;
  reignDays: number;
  defenses: number;
  prestige: number;
  beltImage: string;
  description: string;
  history: {
    wrestler: string;
    date: string;
    event: string;
    daysHeld: number;
  }[];
}

export interface ScheduledMatch {
  id: string;
  title: string;
  event: string;
  arena: string;
  city: string;
  matchType: string;
  wrestlerA: Wrestler;
  wrestlerB: Wrestler;
  stipulation: string;
  scheduledTime: string;
  status: 'UPCOMING' | 'LIVE NOW' | 'COMPLETED';
  odds: { a: string; b: string };
  championshipAtStake?: string;
}

export interface LeaderboardEntry {
  rank: number;
  wrestlerId: string;
  wrestlerName: string;
  nickname: string;
  avatar: string;
  division: Division;
  wins: number;
  losses: number;
  rating: number;
  championships: number;
  streak: string;
  isUser: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  tag: 'LATEST NEWS' | 'UPDATES' | 'NEW WRESTLERS' | 'NEW ARENAS' | 'CHAMPIONSHIP EVENTS';
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string[];
}

export interface GameModeInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
  image: string;
  players: string;
  rulesSnippet: string;
}
