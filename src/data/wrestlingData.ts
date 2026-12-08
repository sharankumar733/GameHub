import { Wrestler, Championship, ScheduledMatch, LeaderboardEntry, NewsArticle, GameModeInfo } from '../types/wrestling';

export const WRESTLERS: Wrestler[] = [
  {
    id: 'titan-reign',
    name: 'TITAN "THE COLOSSUS" VANCE',
    nickname: 'The Cyber Overlord',
    overallRating: 98,
    weightClass: 'Heavyweight',
    division: 'Heavyweight',
    height: "6' 6\"",
    weight: '275 lbs',
    hometown: 'Neo-Detroit, MI',
    alignment: 'Heel',
    finisher: 'Neural Decapitation (Elevated Powerbomb)',
    signatureMove: 'Apex Clothesline & Ground Zero Spinebuster',
    careerWins: 142,
    careerLosses: 18,
    championshipStatus: 'APEX WORLD HEAVYWEIGHT CHAMPION',
    championshipBelt: 'Apex World Heavyweight',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 96,
      grappling: 99,
      submission: 88,
      durability: 98,
      agility: 82,
      charisma: 94
    },
    bio: 'An imposing genetic juggernaut forged in underground combat syndicates. Vance holds the world championship with an iron grip, demolishing every challenger who dares step inside the squared circle.',
    themeSong: 'Reign of the Cyber Titan (Synth-Metal Remix)',
    isUnlocked: true
  },
  {
    id: 'valkyrie-nova',
    name: 'VALKYRIE "PHANTOM" VEX',
    nickname: 'The Emerald Assassin',
    overallRating: 96,
    weightClass: 'Openweight',
    division: 'Women',
    height: "5' 9\"",
    weight: '148 lbs',
    hometown: 'Reykjavik, Iceland',
    alignment: 'Face',
    finisher: 'Valkyrie Flight (Corkscrew 450 Splash)',
    signatureMove: 'Emerald Lock (Inverted Crossface) & Cyber DDT',
    careerWins: 119,
    careerLosses: 14,
    championshipStatus: 'UNDISPUTED WOMEN’S WORLD CHAMPION',
    championshipBelt: 'Apex Women’s World Championship',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 94,
      grappling: 92,
      submission: 97,
      durability: 90,
      agility: 99,
      charisma: 96
    },
    bio: 'A high-flying daredevil with unmatched aerial mastery and surgical joint manipulation. Vex is renowned for impossible feats off the top rope and a ruthless fighting spirit.',
    themeSong: 'Aurora Neon Storm',
    isUnlocked: true
  },
  {
    id: 'kage-shinobi',
    name: 'RYUJI "SHADOW VIPER" KAGE',
    nickname: 'The Cyber Ronin',
    overallRating: 94,
    weightClass: 'Cruiserweight',
    division: 'Cruiserweight',
    height: "5' 11\"",
    weight: '205 lbs',
    hometown: 'Neo-Tokyo, Japan',
    alignment: 'Tweener',
    finisher: 'Shadow Eclipse (Shooting Star Knee Strike)',
    signatureMove: 'Dragon Mist Suplex & Shuriken Enzuigiri',
    careerWins: 98,
    careerLosses: 22,
    championshipStatus: 'APEX UNIVERSAL CHAMPION',
    championshipBelt: 'Apex Universal Title',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 98,
      grappling: 88,
      submission: 92,
      durability: 86,
      agility: 99,
      charisma: 91
    },
    bio: 'Combining traditional martial arts striking with cutting-edge holographic deception, Ryuji strikes from the blind spots and dismantles opponents before they can blink.',
    themeSong: 'Tokyo Neon Protocol',
    isUnlocked: true
  },
  {
    id: 'marcus-blaze',
    name: 'MARCUS "HELLFIRE" BLAZE',
    nickname: 'The Apex Anarchist',
    overallRating: 93,
    weightClass: 'Heavyweight',
    division: 'Heavyweight',
    height: "6' 4\"",
    weight: '260 lbs',
    hometown: 'Chicago, IL',
    alignment: 'Face',
    finisher: 'Inferno Driver (Burning Hammer)',
    signatureMove: 'Anarchy Spear & Gutwrench Piledriver',
    careerWins: 130,
    careerLosses: 31,
    championshipStatus: null,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 95,
      grappling: 94,
      submission: 80,
      durability: 96,
      agility: 85,
      charisma: 98
    },
    bio: 'The charismatic people’s brawler. Blaze turns every ring into an unrelenting brawl of fiery strikes and heart-stopping power slams.',
    themeSong: 'Ignite the Ring (Electric Punk)',
    isUnlocked: true
  },
  {
    id: 'cyber-syndicate-rex',
    name: 'REX "IRONCLAD" STONE',
    nickname: 'The Bio-Mechanical Tank',
    overallRating: 92,
    weightClass: 'Super Heavyweight',
    division: 'Heavyweight',
    height: "6' 8\"",
    weight: '310 lbs',
    hometown: 'Berlin, Germany',
    alignment: 'Heel',
    finisher: 'Titanium Chokeslam',
    signatureMove: 'Freight Train Lariat & Bearhug Suplex',
    careerWins: 110,
    careerLosses: 29,
    championshipStatus: 'TAG TEAM CO-CHAMPION',
    championshipBelt: 'Apex Tag Team Title',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 90,
      grappling: 98,
      submission: 82,
      durability: 99,
      agility: 68,
      charisma: 87
    },
    bio: 'A nearly impenetrable wall of raw human muscle and heavy armor plated fighting trunks. Rex shatters bones with every single impact.',
    themeSong: 'Industrial Siege',
    isUnlocked: true
  },
  {
    id: 'el-fuego-verde',
    name: 'EL FUEGO "VERDE" GUERRERO',
    nickname: 'The Emerald Comet',
    overallRating: 91,
    weightClass: 'Cruiserweight',
    division: 'Cruiserweight',
    height: "5' 8\"",
    weight: '190 lbs',
    hometown: 'Guadalajara, Mexico',
    alignment: 'Face',
    finisher: 'Verde Supernova (630 Senton)',
    signatureMove: 'Springboard Hurricanrana & Aztec Lock',
    careerWins: 104,
    careerLosses: 25,
    championshipStatus: null,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 88,
      grappling: 85,
      submission: 90,
      durability: 84,
      agility: 100,
      charisma: 95
    },
    bio: 'Third generation luchador carrying the sacred glowing emerald mask. Guerrero electrifies audiences with velocity that defies earthly gravity.',
    themeSong: 'Ritual of Velocity',
    isUnlocked: true
  },
  {
    id: 'siren-nyx',
    name: 'NYX "NIGHTSHADE" BLACKWOOD',
    nickname: 'The Queen of Submission',
    overallRating: 95,
    weightClass: 'Featherweight',
    division: 'Women',
    height: "5' 10\"",
    weight: '142 lbs',
    hometown: 'London, United Kingdom',
    alignment: 'Heel',
    finisher: 'Nightfall Guillotine',
    signatureMove: 'Cattle Mutilation & Blackout Kick',
    careerWins: 112,
    careerLosses: 19,
    championshipStatus: 'FORMER 3X WOMEN’S CHAMPION',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 91,
      grappling: 95,
      submission: 100,
      durability: 89,
      agility: 92,
      charisma: 97
    },
    bio: 'A calculating tactician with a venomous ground arsenal. Nyx hunts for ligaments and joints, forcing tapped out submissions in record times.',
    themeSong: 'Venom Symphony (Cyber Gothic)',
    isUnlocked: true
  },
  {
    id: 'dante-cross',
    name: 'DANTE "THE REAPER" CROSS',
    nickname: 'The Dark Messiah',
    overallRating: 94,
    weightClass: 'Heavyweight',
    division: 'Heavyweight',
    height: "6' 5\"",
    weight: '265 lbs',
    hometown: 'Salem, MA',
    alignment: 'Heel',
    finisher: 'Final Judgment (Tombstone Piledriver)',
    signatureMove: 'Hell Gate Choke & Dark Prophecy Cutter',
    careerWins: 138,
    careerLosses: 27,
    championshipStatus: null,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
    portraitLarge: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=900&auto=format&fit=crop',
    stats: {
      striking: 93,
      grappling: 97,
      submission: 89,
      durability: 98,
      agility: 78,
      charisma: 99
    },
    bio: 'A dark psychological mastermind whose ominous arena entrances plunge stadium spotlights into pitch black before striking without mercy.',
    themeSong: 'Funeral of the Neon Gods',
    isUnlocked: true
  }
];

export const CHAMPIONSHIPS: Championship[] = [
  {
    id: 'world-heavyweight',
    name: 'APEX WORLD HEAVYWEIGHT CHAMPIONSHIP',
    brand: 'APEX SUPREMACY',
    currentHolderId: 'titan-reign',
    holderName: 'TITAN "THE COLOSSUS" VANCE',
    holderImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    reignDays: 418,
    defenses: 14,
    prestige: 99,
    beltImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    description: 'The pinnacle prize of modern combat entertainment. Hand-crafted with 24-karat solid gold plating and cybernetic emerald inlay lights.',
    history: [
      { wrestler: 'Titan Vance', date: 'AUG 12, 2025', event: 'Apex WrestleWar III', daysHeld: 418 },
      { wrestler: 'Marcus Blaze', date: 'DEC 14, 2024', event: 'Winter Warzone', daysHeld: 241 },
      { wrestler: 'Dante Cross', date: 'MAR 22, 2024', event: 'Judgement Night', daysHeld: 198 }
    ]
  },
  {
    id: 'universal-championship',
    name: 'APEX UNIVERSAL CYBER TITLE',
    brand: 'NEON SHOWDOWN',
    currentHolderId: 'kage-shinobi',
    holderName: 'RYUJI "SHADOW VIPER" KAGE',
    holderImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    reignDays: 186,
    defenses: 9,
    prestige: 97,
    beltImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    description: 'Forged from high-tensile titanium and pulsing with real-time biometric illumination that synchronizes with the champion’s adrenaline.',
    history: [
      { wrestler: 'Ryuji Kage', date: 'MAR 23, 2026', event: 'Cyber Clash', daysHeld: 186 },
      { wrestler: 'El Fuego Guerrero', date: 'OCT 30, 2025', event: 'Halloween Havoc', daysHeld: 144 }
    ]
  },
  {
    id: 'womens-world',
    name: 'UNDISPUTED WOMEN’S WORLD CHAMPIONSHIP',
    brand: 'APEX EVOLUTION',
    currentHolderId: 'valkyrie-nova',
    holderName: 'VALKYRIE "PHANTOM" VEX',
    holderImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    reignDays: 320,
    defenses: 12,
    prestige: 98,
    beltImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    description: 'The golden crown of the women’s division, celebrated for having hosted the hardest-hitting and highest-rated main events in franchise history.',
    history: [
      { wrestler: 'Valkyrie Vex', date: 'NOV 10, 2025', event: 'Apex Evolution', daysHeld: 320 },
      { wrestler: 'Nyx Blackwood', date: 'JAN 18, 2025', event: 'Royal Dominion', daysHeld: 296 }
    ]
  },
  {
    id: 'tag-team-world',
    name: 'APEX WORLD TAG TEAM CHAMPIONSHIPS',
    brand: 'APEX SYNDICATE',
    currentHolderId: 'cyber-syndicate-rex',
    holderName: 'THE CYBER SYNDICATE (Rex Stone & Apex Drake)',
    holderImage: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    reignDays: 215,
    defenses: 8,
    prestige: 95,
    beltImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    description: 'Twin championship titles featuring interconnecting mechanical gear engravings that symbolize synchronized tag team precision.',
    history: [
      { wrestler: 'The Cyber Syndicate', date: 'FEB 21, 2026', event: 'Tag Team Apocalypse', daysHeld: 215 },
      { wrestler: 'High Voltage Bros', date: 'JUL 14, 2025', event: 'Summer Bash', daysHeld: 222 }
    ]
  }
];

export const SCHEDULED_MATCHES: ScheduledMatch[] = [
  {
    id: 'match-main-event',
    title: 'WORLD TITLE UNIFICATION MAIN EVENT',
    event: 'APEX WRESTLE-FEST 2026',
    arena: 'Neo-Tokyo Cyber Dome',
    city: 'Tokyo, Japan',
    matchType: 'STEEL CAGE WARZONE',
    wrestlerA: WRESTLERS[0], // Titan Vance
    wrestlerB: WRESTLERS[3], // Marcus Blaze
    stipulation: 'Pinfall or Submission Only • No Escape Rule',
    scheduledTime: 'TONIGHT • 8:00 PM EST',
    status: 'LIVE NOW',
    odds: { a: '-180', b: '+150' },
    championshipAtStake: 'APEX WORLD HEAVYWEIGHT CHAMPIONSHIP'
  },
  {
    id: 'match-co-main',
    title: 'WOMEN’S GRUDGE SHOWDOWN',
    event: 'APEX WRESTLE-FEST 2026',
    arena: 'Neo-Tokyo Cyber Dome',
    city: 'Tokyo, Japan',
    matchType: 'LADDER TITLE DEFENSE',
    wrestlerA: WRESTLERS[1], // Valkyrie Vex
    wrestlerB: WRESTLERS[6], // Nyx Blackwood
    stipulation: 'Retrieve the Suspended Championship',
    scheduledTime: 'TONIGHT • 9:15 PM EST',
    status: 'UPCOMING',
    odds: { a: '-120', b: '+110' },
    championshipAtStake: 'UNDISPUTED WOMEN’S WORLD CHAMPIONSHIP'
  },
  {
    id: 'match-cruiser',
    title: 'HIGH-VELOCITY SHOWCASE',
    event: 'APEX WRESTLE-FEST 2026',
    arena: 'Emerald Arena',
    city: 'Las Vegas, NV',
    matchType: '2-OUT-OF-3 FALLS',
    wrestlerA: WRESTLERS[2], // Ryuji Kage
    wrestlerB: WRESTLERS[5], // El Fuego Guerrero
    stipulation: '60-Minute Time Limit • Submission & Pinfall',
    scheduledTime: 'OCT 2, 2026 • 7:30 PM EST',
    status: 'UPCOMING',
    odds: { a: '-105', b: '-115' },
    championshipAtStake: 'APEX UNIVERSAL CYBER TITLE'
  }
];

export const GAME_MODES: GameModeInfo[] = [
  {
    id: 'quick-match',
    title: 'QUICK MATCH',
    subtitle: 'INSTANT SQUARED CIRCLE CLASH',
    description: 'Jump straight into the action with over 35 match stipulations including Hell in a Cell, TLC, Iron Man, and Elimination Chamber.',
    iconName: 'Zap',
    badge: 'INSTANT ACTION',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    players: '1 - 4 Players (Local / Online)',
    rulesSnippet: 'Standard, Hardcore, Falls Count Anywhere, Table Smash'
  },
  {
    id: 'career-mode',
    title: 'CAREER MODE',
    subtitle: 'ROAD TO THE IMMORTALS',
    description: 'Create your custom superstar or take an existing legend on a multi-season journey through underground brawls up to stadium WrestleMania-style main events.',
    iconName: 'Trophy',
    badge: 'DEEP STORY RPG',
    image: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=800&auto=format&fit=crop',
    players: 'Single Player Campaign',
    rulesSnippet: 'Locker room politics, training drills, rivalries & contract choices'
  },
  {
    id: 'championship',
    title: 'CHAMPIONSHIP PURSUIT',
    subtitle: 'DEFEND OR DETHRONE THE KINGS',
    description: 'Climb division rankings through weekly live episodes. Earn title shots, survive grueling gauntlets, and cement a historic 500+ day title reign.',
    iconName: 'Award',
    badge: 'TITLE RUN',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    players: '1 - 2 Players',
    rulesSnippet: 'Continuous title defense schedule with wear-and-tear mechanics'
  },
  {
    id: 'tournament',
    title: 'TOURNAMENT BRACKET',
    subtitle: 'APEX KING OF THE RING',
    description: '16-Superstar or 32-Superstar single elimination tournament. Survive brutal rounds in a single night to claim the prestigious Apex Crown.',
    iconName: 'GitBranch',
    badge: 'ELIMINATION CUP',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    players: '1 - 16 Players (Bracket)',
    rulesSnippet: 'Single elimination with cumulative injury carrying over'
  },
  {
    id: 'royal-rumble',
    title: 'ROYAL RUMBLE',
    subtitle: '30-SUPERSTAR OVER-THE-TOP BATTLE',
    description: '30 superstars enter every 90 seconds. Over-the-top-rope elimination madness where only the last standing superstar punches their ticket to the main event.',
    iconName: 'Flame',
    badge: '30-MAN CHAOS',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    players: 'Up to 8 Players Online + 22 AI',
    rulesSnippet: 'Both feet hit the floor = Elimination'
  },
  {
    id: 'online-multiplayer',
    title: 'ONLINE MULTIPLAYER',
    subtitle: 'RANKED ESPORTS COMBAT LADDER',
    description: 'Compete in buttery smooth rollback netcode online lobbies. Rise through Bronze, Diamond, and Apex Grandmaster divisions with seasonal rank rewards.',
    iconName: 'Globe',
    badge: 'ROLLBACK NETCODE',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    players: 'Global Matchmaking 1v1, 2v2, 6-Way',
    rulesSnippet: 'Anti-cheat secured, server-side referee tracking & spectator mode'
  }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    wrestlerId: 'titan-reign',
    wrestlerName: 'TITAN "THE COLOSSUS" VANCE',
    nickname: 'The Cyber Overlord',
    avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=200&auto=format&fit=crop',
    division: 'Heavyweight',
    wins: 142,
    losses: 18,
    rating: 2980,
    championships: 4,
    streak: 'W12',
    isUser: false
  },
  {
    rank: 2,
    wrestlerId: 'valkyrie-nova',
    wrestlerName: 'VALKYRIE "PHANTOM" VEX',
    nickname: 'The Emerald Assassin',
    avatar: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=200&auto=format&fit=crop',
    division: 'Women',
    wins: 119,
    losses: 14,
    rating: 2915,
    championships: 3,
    streak: 'W8',
    isUser: false
  },
  {
    rank: 3,
    wrestlerId: 'player-profile',
    wrestlerName: 'YOU (APEX CONTENDER)',
    nickname: 'Rising Green Vanguard',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    division: 'Heavyweight',
    wins: 84,
    losses: 9,
    rating: 2890,
    championships: 2,
    streak: 'W6',
    isUser: true
  },
  {
    rank: 4,
    wrestlerId: 'kage-shinobi',
    wrestlerName: 'RYUJI "SHADOW VIPER" KAGE',
    nickname: 'The Cyber Ronin',
    avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop',
    division: 'Cruiserweight',
    wins: 98,
    losses: 22,
    rating: 2840,
    championships: 2,
    streak: 'W4',
    isUser: false
  },
  {
    rank: 5,
    wrestlerId: 'dante-cross',
    wrestlerName: 'DANTE "THE REAPER" CROSS',
    nickname: 'The Dark Messiah',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    division: 'Heavyweight',
    wins: 138,
    losses: 27,
    rating: 2810,
    championships: 3,
    streak: 'L1',
    isUser: false
  },
  {
    rank: 6,
    wrestlerId: 'siren-nyx',
    wrestlerName: 'NYX "NIGHTSHADE" BLACKWOOD',
    nickname: 'The Queen of Submission',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop',
    division: 'Women',
    wins: 112,
    losses: 19,
    rating: 2795,
    championships: 3,
    streak: 'W5',
    isUser: false
  },
  {
    rank: 7,
    wrestlerId: 'marcus-blaze',
    wrestlerName: 'MARCUS "HELLFIRE" BLAZE',
    nickname: 'The Apex Anarchist',
    avatar: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=200&auto=format&fit=crop',
    division: 'Heavyweight',
    wins: 130,
    losses: 31,
    rating: 2770,
    championships: 1,
    streak: 'W2',
    isUser: false
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'TITAN VANCE VS MARCUS BLAZE CAGE WAR ANNOUNCED FOR NEO-TOKYO CLASH',
    tag: 'CHAMPIONSHIP EVENTS',
    date: 'SEPTEMBER 25, 2026',
    readTime: '3 MIN READ',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    summary: 'The Apex Championship Committee has confirmed the blood feud main event: 15-foot reinforced cyber steel cage with no outside interference allowed.',
    content: [
      'After three consecutive unprovoked backstage attacks, World Champion Titan Vance met Marcus Blaze in an impromptu faceoff.',
      'The board of directors approved the brutal stipulation: No disqualification, pinfall or submission must be scored inside the ring.',
      'Over 65,000 tickets sold out in under four minutes for the Neo-Tokyo Cyber Dome.'
    ]
  },
  {
    id: 'news-2',
    title: 'APEX TITAN PATCH 2.4: 120 FPS COMBAT REWORK & NEW COUNTER REVERSALS',
    tag: 'UPDATES',
    date: 'SEPTEMBER 24, 2026',
    readTime: '5 MIN READ',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    summary: 'Discover all balancing notes: improved chain-wrestling window, 4 new OMG top-rope moments, and seamless cross-play rank synchronization.',
    content: [
      'Major physics overhaul on high-angle suplexes and ring rope bounce momentum.',
      'Chain grappling mini-game responsiveness reduced by 8ms for lightning-fast competitive responses.',
      'Added the green holographic arena shader toggle in settings for high-end GPUs.'
    ]
  },
  {
    id: 'news-3',
    title: 'LEGENDARY LUCHADOR EL FUEGO GUERRERO UNLOCKABLE IN APEX CUP',
    tag: 'NEW WRESTLERS',
    date: 'SEPTEMBER 22, 2026',
    readTime: '2 MIN READ',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    summary: 'Complete the 16-Superstar Apex Tournament bracket on Hard difficulty to instantly unlock El Fuego Guerrero and his signature Verde Ring Attire.',
    content: [
      'Players can conquer the gauntlet using any Cruiserweight or Openweight contender.',
      'Unlock includes 3 alternate holographic masks and custom entrance fireworks.'
    ]
  },
  {
    id: 'news-4',
    title: 'NEW CYBER ARENA: THE ORBITAL COLOSSEUM ZERO-G EXPANSION',
    tag: 'NEW ARENAS',
    date: 'SEPTEMBER 19, 2026',
    readTime: '4 MIN READ',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    summary: 'Battle suspended 400 kilometers above Earth in an illuminated vacuum ring dome with interactive turnbuckle laser triggers.',
    content: [
      'Featuring completely new environmental interaction animations.',
      'Crowd audio recorded in an open-air acoustic amphitheater.'
    ]
  }
];
