import { useEffect, useState } from "react";
import AnimeCard from "../components/AnimeCard";

export default function Home() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const url = "https://api.jikan.moe/v4/top/anime?limit=12";

    async function fetchAnimes() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error();

        const data = await res.json();
        setAnimes(data.data);
      } catch {
        setError("Error cargando animes");
      } finally {
        setLoading(false);
      }
    }

    fetchAnimes();
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Lista de Animes</h1>

      <div style={{ display: "grid", gap: 16 }}>
        {animes.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  );
}
