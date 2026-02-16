import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function AnimeDetail() {
  const { id } = useParams();

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const url = `https://api.jikan.moe/v4/anime/${id}`;

    async function fetchAnime() {
      try {
        const res = await fetch(url);

        if (res.status === 404) {
          setAnime(null);
          return;
        }

        if (!res.ok) throw new Error();

        const data = await res.json();
        setAnime(data.data);
      } catch {
        setError("Error cargando anime");
      } finally {
        setLoading(false);
      }
    }

    fetchAnime();
  }, [id]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;
  if (!anime) return <p>No se encontró el anime</p>;

  return (
    <div>
      <Link to="/">Volver</Link>

      <h1>{anime.title}</h1>

      <img
        src={anime.images?.jpg?.large_image_url}
        alt={anime.title}
        style={{ width: 250 }}
      />

      <h2>Titles list</h2>
      <ul>
        {anime.titles.map((t, index) => (
          <li key={index}>
            {t.type}: {t.title}
          </li>
        ))}
      </ul>

      <h2>Synopsis</h2>
      <p>{anime.synopsis}</p>

      <p>
        <strong>Started date:</strong> {anime.aired?.from || "N/A"}
      </p>

      <p>
        <strong>Ended date:</strong> {anime.aired?.to || "N/A"}
      </p>
    </div>
  );
}
