import styles from "./SourceBadge.module.css";

type Props = {
  source: "cache" | "api";
};

export default function SourceBadge({ source }: Props) {
  const label = source === "cache" ? "Desde caché" : "Desde API";
  const badgeClass = source === "cache" ? styles.cache : styles.api;

  return <span className={`${styles.badge} ${badgeClass}`}>{label}</span>;
}
