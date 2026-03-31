import { Database } from "bun:sqlite";

const db = new Database("pokemon_cache.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS pokemon_cache (
    id INTEGER PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    data TEXT NOT NULL,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

async function fetchFromPokeAPI(nameOrId: string) {
  const url = `https://pokeapi.co/api/v2/pokemon/${nameOrId.toLowerCase()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Pokemon "${nameOrId}" not found`);
  return await res.json();
}

function normalizePokemon(raw: any) {
  return {
    id: raw.id,
    name: raw.name,
    sprites: {
      front_default: raw.sprites.front_default,
      back_default: raw.sprites.back_default,
      front_shiny: raw.sprites.front_shiny,
      back_shiny: raw.sprites.back_shiny,
      official: raw.sprites.other?.["official-artwork"]?.front_default ?? null,
      official_shiny: raw.sprites.other?.["official-artwork"]?.front_shiny ?? null,
    },
    types: raw.types.map((t: any) => t.type.name),
    stats: raw.stats.map((s: any) => ({ name: s.stat.name, value: s.base_stat })),
    height: raw.height,
    weight: raw.weight,
    abilities: raw.abilities.map((a: any) => a.ability.name),
  };
}

async function getPokemon(nameOrId: string) {
  const key = nameOrId.toLowerCase();

  // Try cache by name
  const byName = db.query("SELECT * FROM pokemon_cache WHERE name = ?").get(key);
  if (byName) {
    return { data: JSON.parse((byName as any).data), source: "cache" };
  }

  // Try cache by id (if numeric)
  if (!isNaN(Number(key))) {
    const byId = db.query("SELECT * FROM pokemon_cache WHERE id = ?").get(Number(key));
    if (byId) {
      return { data: JSON.parse((byId as any).data), source: "cache" };
    }
  }

  // Fetch from API
  const raw = await fetchFromPokeAPI(key);
  const normalized = normalizePokemon(raw);

  // Store in cache
  db.query(
    "INSERT OR REPLACE INTO pokemon_cache (id, name, data) VALUES (?, ?, ?)"
  ).run(normalized.id, normalized.name, JSON.stringify(normalized));

  return { data: normalized, source: "api" };
}

const server = Bun.serve({
  port: 3001,
  async fetch(req) {
    if (req.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(req.url);

    if (url.pathname === "/api/pokemon" && req.method === "GET") {
      const query = url.searchParams.get("q");
      if (!query) {
        return Response.json({ error: "Missing query parameter 'q'" }, { status: 400, headers: corsHeaders });
      }

      try {
        const result = await getPokemon(query.trim());
        return Response.json(result, { headers: corsHeaders });
      } catch (e: any) {
        return Response.json({ error: e.message }, { status: 404, headers: corsHeaders });
      }
    }

    if (url.pathname === "/api/cache" && req.method === "GET") {
      const cached = db.query("SELECT id, name, created_at FROM pokemon_cache ORDER BY created_at DESC").all();
      return Response.json(cached, { headers: corsHeaders });
    }

    return Response.json({ error: "Not found" }, { status: 404, headers: corsHeaders });
  },
});

console.log(`🌙 Pokemoon backend running on http://localhost:${server.port}`);
