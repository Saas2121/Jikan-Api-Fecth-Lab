import { Link } from "react-router-dom";

export default function AnimeCard({ anime }) {
  const image = anime?.images?.jpg?.large_image_url;

  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      {image && (
        <img
          src={image}
          alt={anime.title}
          style={{ width: 200 }}
        />
      )}

      <h3>{anime.title}</h3>

      <p>
        {anime.synopsis
          ? anime.synopsis.slice(0, 150) + "..."
          : "Sin sinopsis"}
      </p>

      <Link to={`/anime/${anime.mal_id}`}>
        Ver más
      </Link>
    </div>
  );
}
