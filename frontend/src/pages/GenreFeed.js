import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function GenreFeed() {
  const { genre } = useParams();

  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load recommendations
  useEffect(() => {
    loadRecs();
  }, [genre]);

  const loadRecs = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/recs/genre/${genre}`);
      setRecs(res.data);
    } catch (err) {
      console.error("GENRE FEED ERROR:", err);
      alert("Failed to load genre feed");
    } finally {
      setLoading(false);
    }
  };

  // Delete recommendation (everyone allowed)
  const deleteRec = async (id) => {
    if (!window.confirm("Delete this recommendation?")) return;

    try {
      await API.delete(`/recs/public/${id}`);
      loadRecs();
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert("Failed to delete recommendation");
    }
  };

  if (loading) return <h3>Loading...</h3>;

  return (
    <div className="page-container">
      <h2 className="page-title">Genre: {genre}</h2>

      {recs.length === 0 && (
        <p className="no-data">No recommendations yet.</p>
      )}

      <div className="genre-list">
        {recs.map((r) => (
          <div key={r._id} className="genre-card">
            <div className="card-left">
              <img
                src={
                  r.poster
                    ? `https://image.tmdb.org/t/p/w200${r.poster}`
                    : "https://via.placeholder.com/150"
                }
                className="poster-img"
                alt=""
              />
            </div>

            <div className="card-right">
              <h3 className="movie-title">{r.title}</h3>
              <p className="from-text">
                <b>From:</b> {r.fromUser?.name || "Unknown"}
              </p>

              {r.note && <p className="note-text"><i>{r.note}</i></p>}

              <button className="delete-btn" onClick={() => deleteRec(r._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
