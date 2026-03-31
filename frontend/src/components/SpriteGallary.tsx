import type { PokemonSprites } from "../types";
import styles from "./SpriteGallary.module.css";

type Props = {
  sprites: PokemonSprites;
};

export default function SpriteGallary({ sprites }: Props) {
  const images = [
    { label: "Frontal", url: sprites.front_default },
    { label: "Espalda", url: sprites.back_default },
    { label: "Brillante frontal", url: sprites.front_shiny },
    { label: "Brillante espalda", url: sprites.back_shiny },
    { label: "Oficial", url: sprites.official },
    { label: "Oficial brillante", url: sprites.official_shiny }
  ].filter((item) => item.url);

  return (
    <div className={styles.gallery}>
      {images.map((item) => (
        <div key={item.label} className={styles.item}>
          <img src={item.url!} alt={`${item.label} del Pokémon`} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
