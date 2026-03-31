import { useState } from "react";
import { searchPokemon } from "./api";
import type { PokemonResult } from "./types";
import SearchForm from "./components/SearchForm";
import PokemonCard from "./components/PokemonCard";
import CachePanel from "./components/CachePanel";
import styles from "./App.module.css";

export default function App() {
  const [result, setResult] = useState<PokemonResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await searchPokemon(query);
      setResult(res);
      setRefreshKey((k) => k + 1);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.logoWrap}>
          <span className={styles.logoIcon}>◈</span>
          <h1 className={styles.logo}>POKEMOON</h1>
          <span className={styles.logoIcon}>◈</span>
        </div>
        <p className={styles.subtitle}>
          Pokédex con caché local &nbsp;·&nbsp; Bun + SQLite + React 19
        </p>
      </header>

      <main className={styles.main}>
        <SearchForm onSearch={handleSearch} loading={loading} />

        <CachePanel onSelect={handleSearch} refreshKey={refreshKey} />

        {error && (
          <div className={styles.error}>
            <span className={styles.errorIcon}>⚠</span>
            <span>{error}</span>
          </div>
        )}

        {result && (
          <PokemonCard pokemon={result.data} source={result.source} />
        )}

        {!result && !error && !loading && (
          <div className={styles.empty}>
            <div className={styles.emptyOrb} />
            <p>Busca un Pokémon para comenzar</p>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        Datos de{" "}
        <a href="https://pokeapi.co" target="_blank" rel="noreferrer">
          PokéAPI
        </a>{" "}
        · Caché local SQLite
      </footer>
    </div>
  );
}
