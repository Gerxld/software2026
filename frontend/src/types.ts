export type PokemonSprites = {
  front_default: string | null;
  back_default: string | null;
  front_shiny: string | null;
  back_shiny: string | null;
  official: string | null;
  official_shiny: string | null;
};

export type PokemonStat = {
  name: string;
  value: number;
};

export type Pokemon = {
  id: number;
  name: string;
  sprites: PokemonSprites;
  types: string[];
  stats: PokemonStat[];
  height: number;
  weight: number;
  abilities: string[];
};

export type PokemonResult = {
  data: Pokemon;
  source: "cache" | "api";
};

export type CacheItem = {
  id: number;
  name: string;
  created_at: string;
};
