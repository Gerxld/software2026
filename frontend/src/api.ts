import type { CacheItem, PokemonResult } from "./types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export async function searchPokemon(query: string): Promise<PokemonResult> {
  const response = await fetch(`${BASE_URL}/api/pokemon?q=${encodeURIComponent(query)}`);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Error al buscar el Pokémon");
  }

  return payload as PokemonResult;
}

export async function fetchCacheList(): Promise<CacheItem[]> {
  const response = await fetch(`${BASE_URL}/api/cache`);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Error al cargar el caché");
  }

  return payload as CacheItem[];
}
