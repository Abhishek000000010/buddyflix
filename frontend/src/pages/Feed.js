import React, { useEffect, useState } from "react";
import API from "../api/api";
import "./Feed.css";

export default function Feed() {
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    API.get("/recs/inbox")
      .then((res) => setRecs(res.data))
      .catch(() => alert("Failed to load inbox"));
  }, []);

  // Accept recommendation
  const acceptRec = async (id) => {
    try {
      await API.post(`/recs/respond/${id}`, { status: "accepted" });
      setRecs((prev) => prev.map((r) => (r._id === id ? { ...r, status: "accepted" } : r)));
    } catch {
      alert("Failed to accept");
    }
  };

  // Reject recommendation → automatically deletes
  const rejectRec = async (id) => {
    try {
      await API.post(`/recs/respond/${id}`, { status: "rejected" });
      setRecs((prev) => prev.filter((r) => r._id !== id));
    } catch {
      alert("Failed to reject");
    }
  };

  return (
    <div className="feed-container">
      <h2 className="feed-title">Inbox</h2>

      <div className="feed-list">
        {recs.map((rec) => (
          <div key={rec._id} className="feed-card fade-in">
            
            {/* Poster */}
            <img
              src={
                rec.poster
                  ? `https://image.tmdb.org/t/p/w300${rec.poster}`
                  : "/no-poster.png"
              }
              alt=""
              className="feed-poster"
            />

            {/* Content */}
            <div className="feed-content">
              <h3 className="feed-movie-title">{rec.title}</h3>

              <p className="feed-from">
                <strong>From:</strong> {rec.fromUser?.name} ({rec.fromUser?.email})
              </p>

              <p className="feed-note">{rec.note}</p>

              {/* Buttons + Status */}
              <div className="feed-actions">
                {rec.status === "accepted" ? (
                  <span className="accepted-label">Accepted ✔</span>
                ) : (
                  <>
                    <button className="btn-accept" onClick={() => acceptRec(rec._id)}>
                      Accept
                    </button>
                    <button className="btn-reject" onClick={() => rejectRec(rec._id)}>
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
