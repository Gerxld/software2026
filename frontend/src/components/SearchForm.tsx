import { useState, type FormEvent } from "react";
import styles from "./SearchForm.module.css";

type Props = {
  onSearch: (query: string) => Promise<void>;
  loading: boolean;
};

export default function SearchForm({ onSearch, loading }: Props) {
  const [query, setQuery] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery) return;
    await onSearch(cleanQuery);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="pokemon-query" className={styles.label}>
        Nombre o ID del Pokémon
      </label>
      <div className={styles.control}>
        <input
          id="pokemon-query"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ej: Pikachu o 25"
          className={styles.input}
          autoComplete="off"
        />
        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>
    </form>
  );
}
