import { useEffect, useState } from "react";
import { fetchCacheList } from "../api";
import type { CacheItem } from "../types";
import styles from "./CachePanel.module.css";

type Props = {
  onSelect: (query: string) => Promise<void>;
  refreshKey: number;
};

export default function CachePanel({ onSelect, refreshKey }: Props) {
  const [items, setItems] = useState<CacheItem[]>([]);
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCache = async () => {
      setLoading(true);
      setError(null);
      try {
        setItems(await fetchCacheList());
      } catch (err: any) {
        setError(err.message || "Error al cargar el caché");
      } finally {
        setLoading(false);
      }
    };

    loadCache();
  }, [refreshKey]);

  return (
    <section className={styles.panel}>
      <button className={styles.toggle} type="button" onClick={() => setOpen((prev) => !prev)}>
        <span className={styles.dot} />
        Historial local
        <span className={styles.arrow}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className={styles.list}>
          {loading && <span>Cargando caché...</span>}
          {error && <span>{error}</span>}
          {!loading && !error && items.length === 0 && <span>No hay datos en caché aún</span>}
          {!loading && !error &&
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.item}
                onClick={() => onSelect(item.name)}
              >
                <span className={styles.itemId}>#{item.id}</span>
                <span className={styles.itemName}>{item.name}</span>
              </button>
            ))}
        </div>
      )}
    </section>
  );
}
