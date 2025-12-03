export type Plant = {
  id: number;
  name: string;
  scientific?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  light: "Low" | "Medium" | "Bright";
  water: "Low" | "Moderate" | "Frequent";
  rarity?: "Common" | "Uncommon" | "Rare";
  description: string;
};

export type User = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;
  company?: {
    name: string;
    catchPhrase?: string;
    bs?: string;
  };
  address?: {
    street?: string;
    suite?: string;
    city?: string;
    zipcode?: string;
    geo?: {
      lat: string;
      lng: string;
    };
  };
};