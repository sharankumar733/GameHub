import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Sleep helper
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function searchSteamApp(gameName) {
  try {
    const cleanQuery = gameName
      .replace(/[:\-–—!?'"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(cleanQuery)}&l=english&cc=US`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.items && data.items.length > 0) {
      const topMatch = data.items[0];
      return {
        id: topMatch.id,
        name: topMatch.name
      };
    }
  } catch (err) {
    // silently catch network errors
  }
  return null;
}

async function run() {
  const dataDir = path.join(rootDir, 'src', 'data');
  const partitionFiles = fs.readdirSync(dataDir).filter(f => f.startsWith('gamesPart') && f.endsWith('.ts'));

  console.log('Scanning partitions for games needing authentic Steam App IDs...');
  
  // Cache of found IDs so we don't repeat queries
  const cacheFile = path.join(rootDir, 'scripts', 'steam_cache.json');
  let cache = {};
  if (fs.existsSync(cacheFile)) {
    try {
      cache = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'));
    } catch (e) {}
  }

  for (const file of partitionFiles) {
    const filePath = path.join(dataDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const jsonMatch = content.match(/export const gamesPart\d+: Game\[\] = (\[[\s\S]*\]);/);
    if (!jsonMatch) continue;

    const gamesList = JSON.parse(jsonMatch[1]);
    let changed = false;

    for (let i = 0; i < gamesList.length; i++) {
      const game = gamesList[i];
      // Check if already has steam cloudflare poster
      if (game.images?.poster?.includes('steamstatic.com')) {
        continue;
      }

      // Check cache first
      if (cache[game.name]) {
        const cachedId = cache[game.name];
        if (cachedId > 0) {
          game.stores = game.stores || {};
          game.stores.steam = game.stores.steam || `https://store.steampowered.com/app/${cachedId}/`;
          game.images = {
            logo: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${cachedId}/logo.png`,
            icon: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${cachedId}/capsule_231x87.jpg`,
            poster: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${cachedId}/header.jpg`,
            banner: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${cachedId}/capsule_616x353.jpg`
          };
          changed = true;
        }
        continue;
      }

      // Query Steam
      console.log(`Searching Steam for: "${game.name}"...`);
      const result = await searchSteamApp(game.name);
      if (result && result.id) {
        cache[game.name] = result.id;
        game.stores = game.stores || {};
        game.stores.steam = game.stores.steam || `https://store.steampowered.com/app/${result.id}/`;
        game.images = {
          logo: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${result.id}/logo.png`,
          icon: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${result.id}/capsule_231x87.jpg`,
          poster: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${result.id}/header.jpg`,
          banner: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${result.id}/capsule_616x353.jpg`
        };
        changed = true;
        console.log(` -> Found: ${result.name} (App ID ${result.id})`);
      } else {
        cache[game.name] = -1; // Not found on Steam
      }

      // Polite delay between queries (100ms)
      await sleep(100);
    }

    if (changed) {
      const newContent = `import { Game } from '../types';\n\nexport const ${file.replace('.ts', '')}: Game[] = ${JSON.stringify(gamesList, null, 2)};\n`;
      fs.writeFileSync(filePath, newContent, 'utf-8');
      console.log(`Saved updated partition: ${file}`);
    }

    // Save cache periodically
    fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf-8');
  }

  console.log('Finished Steam catalog enrichment!');
}

run();
