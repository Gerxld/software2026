import styles from "./SourceBadge.module.css";

type Props = {
  source: "cache" | "api";
};

export default function SourceBadge({ source }: Props) {
  const label = source === "cache" ? "Caché local" : "PokeAPI";
  const badgeClass = source === "cache" ? styles.cache : styles.api;

  return <span className={`${styles.badge} ${badgeClass}`}>{label}</span>;
}
