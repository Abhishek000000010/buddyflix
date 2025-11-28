import React from "react";
import { Link } from "react-router-dom";
import "../style.css"; // make sure your global CSS is loaded

export default function Genres() {
  const genres = [
    "Action",
    "Comedy",
    "Romance",
    "Horror",
    "Sci-Fi",
    "Drama",
    "Thriller",
    "Animation"
  ];

  return (
    <div className="genres-container">
      <h2 className="page-title">Browse by Genre</h2>

      <div className="genre-chips">
        {genres.map((g) => (
          <Link key={g} to={`/genre/${g}`} className="genre-chip">
            {g}
          </Link>
        ))}
      </div>
    </div>
  );
}
