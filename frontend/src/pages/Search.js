import React, { useState } from "react";
import axios from "axios";
import RecommendModal from "../components/RecommendModal";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async () => {
    if (!query) return;

    const key = process.env.REACT_APP_TMDB_KEY;

    try {
      // Search Movies
      const movieURL = `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${encodeURIComponent(
        query
      )}`;

      // Search TV Web Series
      const tvURL = `https://api.themoviedb.org/3/search/tv?api_key=${key}&query=${encodeURIComponent(
        query
      )}`;

      const [movieRes, tvRes] = await Promise.all([
        axios.get(movieURL),
        axios.get(tvURL),
      ]);

      const movieResults = movieRes.data.results || [];
      const tvResults = tvRes.data.results || [];

      // Normalize TV series format
      const tvFormatted = tvResults.map((show) => ({
        ...show,
        title: show.name, // TV uses 'name'
        release_date: show.first_air_date, // TV uses 'first_air_date'
        media_type: "tv",
      }));

      const combined = [...movieResults, ...tvFormatted];

      setResults(combined);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch results");
    }
  };

  return (
    <div>
      <h3>Search Movies & Web Series</h3>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={searchMovies}>Search</button>
      </div>

      {/* Movie / TV Cards */}
      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        {results.map((m) => (
          <div key={m.id} className="card">
            <img
              src={
                m.poster_path
                  ? `https://image.tmdb.org/t/p/w92${m.poster_path}`
                  : ""
              }
              alt=""
            />

            <div style={{ flex: 1 }}>
              <b>
                {m.title} ({m.release_date?.slice(0, 4)})
                {m.media_type === "tv" && "  📺"} {/* Add TV icon */}
              </b>
              <p>
                <small>{m.overview?.slice(0, 120)}...</small>
              </p>
            </div>

            <button onClick={() => setSelectedMovie(m)}>Recommend</button>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <RecommendModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onSent={() => {}}
        />
      )}
    </div>
  );
}
