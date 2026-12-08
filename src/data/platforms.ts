import { PlatformInfo } from '../types';

export const platforms: PlatformInfo[] = [
  {
    id: 'Android',
    name: 'Android',
    slug: 'android',
    icon: '📱',
    storeName: 'Google Play Store',
    description: 'Explore top mobile games available on the Google Play Store.',
  },
  {
    id: 'iOS',
    name: 'iOS',
    slug: 'ios',
    icon: '🍏',
    storeName: 'Apple App Store',
    description: 'Discover premier titles on the Apple App Store for iPhone & iPad.',
  },
  {
    id: 'PC',
    name: 'PC',
    slug: 'pc',
    icon: '💻',
    storeName: 'Steam & Epic Games',
    description: 'Play AAA blockbusters and indie masterworks on Steam & Epic Games Store.',
  },
  {
    id: 'PlayStation',
    name: 'PlayStation',
    slug: 'playstation',
    icon: '🎮',
    storeName: 'PlayStation Store',
    description: 'Immerse yourself in PlayStation 4 and PlayStation 5 games.',
  },
  {
    id: 'Xbox',
    name: 'Xbox',
    slug: 'xbox',
    icon: '💚',
    storeName: 'Xbox Store',
    description: 'Experience high-performance console gaming across Xbox Series X|S and Xbox One.',
  },
  {
    id: 'Nintendo Switch',
    name: 'Nintendo Switch',
    slug: 'nintendo-switch',
    icon: '🔴',
    storeName: 'Nintendo eShop',
    description: 'Enjoy handheld and docked gaming through the Nintendo eShop.',
  },
];

export const PLATFORMS_LIST = platforms;
