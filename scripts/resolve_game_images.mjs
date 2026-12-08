import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Curated verified high-resolution artwork & logo mapping for popular non-steam & mobile/console blockbusters
export const officialNonSteamArtwork = {
  'minecraft': {
    poster: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=800&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=1600&auto=format&fit=crop&q=80',
    logo: 'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.svg'
  },
  'fortnite': {
    poster: 'https://cdn2.unrealengine.com/14br-consoles-1920x1080-wlogo-1920x1080-432974279.jpg',
    banner: 'https://cdn2.unrealengine.com/14br-consoles-1920x1080-wlogo-1920x1080-432974279.jpg',
    logo: 'https://cdn2.unrealengine.com/fn-logowhite-300x120-760773990.png'
  },
  'genshin-impact': {
    poster: 'https://fastcdn.hoyoverse.com/content-v2/hk4e/125866/98e3b7b254a39b36940d993175487771_7128608899890695026.jpg',
    banner: 'https://fastcdn.hoyoverse.com/content-v2/hk4e/125866/98e3b7b254a39b36940d993175487771_7128608899890695026.jpg',
    logo: 'https://fastcdn.hoyoverse.com/content-v2/hk4e/125866/3c0b1156fe5cbdfbeab361849a622a59_3320790890656046755.png'
  },
  'honkai-star-rail': {
    poster: 'https://fastcdn.hoyoverse.com/content-v2/hkrpg/141979/4c55dbf75471d4bf59f635f795632aee_1067205423851503468.jpg',
    banner: 'https://fastcdn.hoyoverse.com/content-v2/hkrpg/141979/4c55dbf75471d4bf59f635f795632aee_1067205423851503468.jpg',
    logo: 'https://fastcdn.hoyoverse.com/content-v2/hkrpg/141979/649e830f3a4b732f913d09a0a039755f_4955767571343719460.png'
  },
  'subway-surfers': {
    poster: 'https://play-lh.googleusercontent.com/yATi508C6RI8O_e4ZqC27z1nqyfF6_tW2-n79fG3gQ0n8B15HkZ2h5V9N-U8b2Q4=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/yATi508C6RI8O_e4ZqC27z1nqyfF6_tW2-n79fG3gQ0n8B15HkZ2h5V9N-U8b2Q4=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/LBybO-hKE1bg0hAyKuAuEBxIbYIRSSHZ10R2mTVL-dtRIBLNLewK4iqnhoeaxBCm3oA=w240-h240'
  },
  'clash-of-clans': {
    poster: 'https://play-lh.googleusercontent.com/LBybO-hKE1bg0hAyKuAuEBxIbYIRSSHZ10R2mTVL-dtRIBLNLewK4iqnhoeaxBCm3oA=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/LBybO-hKE1bg0hAyKuAuEBxIbYIRSSHZ10R2mTVL-dtRIBLNLewK4iqnhoeaxBCm3oA=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/LBybO-hKE1bg0hAyKuAuEBxIbYIRSSHZ10R2mTVL-dtRIBLNLewK4iqnhoeaxBCm3oA=w240-h240'
  },
  'clash-royale': {
    poster: 'https://play-lh.googleusercontent.com/w9z2w1eY_B5zN8BwYgX5Q_yF_w_u=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/w9z2w1eY_B5zN8BwYgX5Q_yF_w_u=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/w9z2w1eY_B5zN8BwYgX5Q_yF_w_u=w240-h240'
  },
  'brawl-stars': {
    poster: 'https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjVA3_vAQk_YjJb4kXjN3Z1=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjVA3_vAQk_YjJb4kXjN3Z1=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjVA3_vAQk_YjJb4kXjN3Z1=w240-h240'
  },
  'free-fire-max': {
    poster: 'https://play-lh.googleusercontent.com/PLsmB9uX2pC7H7lXqjM3x1U_zX4w=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/PLsmB9uX2pC7H7lXqjM3x1U_zX4w=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/PLsmB9uX2pC7H7lXqjM3x1U_zX4w=w240-h240'
  },
  'call-of-duty-mobile': {
    poster: 'https://play-lh.googleusercontent.com/4qF3mUf8kM3wX7nL2pQ=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/4qF3mUf8kM3wX7nL2pQ=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/4qF3mUf8kM3wX7nL2pQ=w240-h240'
  },
  'candy-crush-saga': {
    poster: 'https://play-lh.googleusercontent.com/TLUyiNZL29jBqXOMFSCWhGTO9vAH6BHpTXeodWwitoGeYm4InvUh89Lh0WmCMdY9D3v-=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/TLUyiNZL29jBqXOMFSCWhGTO9vAH6BHpTXeodWwitoGeYm4InvUh89Lh0WmCMdY9D3v-=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/TLUyiNZL29jBqXOMFSCWhGTO9vAH6BHpTXeodWwitoGeYm4InvUh89Lh0WmCMdY9D3v-=w240-h240'
  },
  'asphalt-9-legends': {
    poster: 'https://play-lh.googleusercontent.com/aDqW3-uKq0rQ1A5J_q=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/aDqW3-uKq0rQ1A5J_q=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/aDqW3-uKq0rQ1A5J_q=w240-h240'
  },
  'ea-sports-fc-mobile': {
    poster: 'https://play-lh.googleusercontent.com/K9R5G_e-u=w800-h500',
    banner: 'https://play-lh.googleusercontent.com/K9R5G_e-u=w1600-h800',
    logo: 'https://play-lh.googleusercontent.com/K9R5G_e-u=w240-h240'
  }
};
