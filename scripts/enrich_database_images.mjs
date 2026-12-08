import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { steamAppIdMap } from './steam_app_ids.mjs';
import { officialNonSteamArtwork } from './resolve_game_images.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Helper to sanitize slug
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-');
}

// Extract appid from steam url if present
function extractSteamAppId(steamUrl) {
  if (!steamUrl) return null;
  const match = steamUrl.match(/\/app\/(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}

// Generate authentic steam CDN image bundle
function getSteamImages(appId) {
  return {
    poster: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`,
    banner: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appId}/capsule_616x353.jpg`,
    library: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`,
    logo: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appId}/logo.png`,
    icon: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appId}/capsule_231x87.jpg`
  };
}

// Fallback search in map or fuzzy match
function findAppId(name, slug, steamUrl) {
  // 1. Direct from store url
  const fromUrl = extractSteamAppId(steamUrl);
  if (fromUrl) return fromUrl;

  // 2. Direct name match in dictionary
  if (steamAppIdMap[name]) return steamAppIdMap[name];

  // 3. Normalized case-insensitive match
  const lowerName = name.toLowerCase().trim();
  for (const [key, id] of Object.entries(steamAppIdMap)) {
    if (key.toLowerCase().trim() === lowerName) {
      return id;
    }
  }

  // 4. Substring / clean title match
  const cleanName = lowerName.replace(/[:\-–—!?'"]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [key, id] of Object.entries(steamAppIdMap)) {
    const cleanKey = key.toLowerCase().replace(/[:\-–—!?'"]/g, ' ').replace(/\s+/g, ' ').trim();
    if (cleanKey === cleanName || cleanKey.includes(cleanName) || cleanName.includes(cleanKey)) {
      return id;
    }
  }

  return null;
}

async function processAllPartitions() {
  console.log('Enriching all games partitions with authentic images...');
  const dataDir = path.join(rootDir, 'src', 'data');
  const partitionFiles = fs.readdirSync(dataDir).filter(f => f.startsWith('gamesPart') && f.endsWith('.ts'));

  let totalGamesProcessed = 0;
  let steamMatched = 0;
  let nonSteamMatched = 0;
  let remainingGames = [];

  for (const file of partitionFiles) {
    const filePath = path.join(dataDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Extract JSON array from export const gamesPartX: Game[] = [...]
    const jsonMatch = content.match(/export const gamesPart\d+: Game\[\] = (\[[\s\S]*\]);/);
    if (!jsonMatch) {
      console.warn(`Could not parse JSON in ${file}`);
      continue;
    }

    let gamesList;
    try {
      gamesList = JSON.parse(jsonMatch[1]);
    } catch (e) {
      console.error(`JSON parse error in ${file}:`, e);
      continue;
    }

    const updatedGames = gamesList.map(game => {
      totalGamesProcessed++;
      const slug = game.slug || slugify(game.name);

      // Check non-steam verified list
      if (officialNonSteamArtwork[slug]) {
        nonSteamMatched++;
        const custom = officialNonSteamArtwork[slug];
        return {
          ...game,
          images: {
            logo: custom.logo || game.images?.logo,
            icon: custom.poster || game.images?.icon,
            poster: custom.poster || game.images?.poster,
            banner: custom.banner || game.images?.banner
          }
        };
      }

      // Check Steam App ID
      const appId = findAppId(game.name, slug, game.stores?.steam);
      if (appId) {
        steamMatched++;
        const steamImgs = getSteamImages(appId);
        return {
          ...game,
          stores: {
            ...game.stores,
            steam: game.stores?.steam || `https://store.steampowered.com/app/${appId}/`
          },
          images: {
            logo: steamImgs.logo,
            icon: steamImgs.icon,
            poster: steamImgs.poster,
            banner: steamImgs.banner
          }
        };
      }

      remainingGames.push(game);
      return game;
    });

    const newContent = `import { Game } from '../types';\n\nexport const ${file.replace('.ts', '')}: Game[] = ${JSON.stringify(updatedGames, null, 2)};\n`;
    fs.writeFileSync(filePath, newContent, 'utf-8');
  }

  console.log(`Summary: Processed ${totalGamesProcessed} games.`);
  console.log(`Steam direct/fuzzy matched: ${steamMatched}`);
  console.log(`Non-Steam blockbusters matched: ${nonSteamMatched}`);
  console.log(`Remaining to query or match: ${remainingGames.length}`);

  return remainingGames;
}

processAllPartitions();
