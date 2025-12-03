import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './index.css';
import App from './App.tsx';
import type { Plant } from './types.ts';

const plants: Plant[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    scientific: "Monstera deliciosa",
    difficulty: "Medium",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description: "Known for its iconic split leaves and tropical look."
  },
  {
    id: 2,
    name: "Snake Plant",
    scientific: "Sansevieria trifasciata",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "A hardy, low-maintenance plant perfect for beginners."
  },
  {
    id: 3,
    name: "Fiddle Leaf Fig",
    scientific: "Ficus lyrata",
    difficulty: "Hard",
    light: "Bright",
    water: "Moderate",
    rarity: "Rare",
    description: "Stunning statement plant with large violin-shaped leaves."
  },
  {
    id: 4,
    name: "String of Hearts",
    scientific: "Ceropegia woodii",
    difficulty: "Medium",
    light: "Medium",
    water: "Low",
    rarity: "Rare",
    description: "Coin-shaped leaves; easy to propagate; prefers bright, indirect light."
  },
  {
    id: 5,
    name: "ZZ Plant",
    scientific: "Zamioculcas zamiifolia",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "Extremely resilient and tolerates neglect well."
  }
];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App plants={plants} />
  </StrictMode>,
);