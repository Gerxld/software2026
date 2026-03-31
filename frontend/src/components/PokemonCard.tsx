import type { Pokemon } from "../types";
import SourceBadge from "./SourceBadge";
import SpriteGallary from "./SpriteGallary";
import styles from "./PokemonCard.module.css";

type Props = {
  pokemon: Pokemon;
  source: "cache" | "api";
};

export default function PokemonCard({ pokemon, source }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <span className={styles.id}>#{pokemon.id.toString().padStart(3, "0")}</span>
          <h2 className={styles.name}>{pokemon.name}</h2>
          <div className={styles.meta}>
            {pokemon.types.map((type) => (
              <span key={type} className={styles.type}>
                {type}
              </span>
            ))}
          </div>
        </div>
        <SourceBadge source={source} />
      </div>

      <SpriteGallary sprites={pokemon.sprites} />

      <div className={styles.details}>
        <div className={styles.section}>
          <h3>Stats</h3>
          <ul className={styles.stats}>
            {pokemon.stats.map((stat) => (
              <li key={stat.name}>
                <span>{stat.name}</span>
                <strong>{stat.value}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h3>Altura / Peso</h3>
          <p>{(pokemon.height / 10).toFixed(1)} m · {(pokemon.weight / 10).toFixed(1)} kg</p>
        </div>

        <div className={styles.section}>
          <h3>Habilidades</h3>
          <p>{pokemon.abilities.join(", ")}</p>
        </div>
      </div>
    </article>
  );
}
