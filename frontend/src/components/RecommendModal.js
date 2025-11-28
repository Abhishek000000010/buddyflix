import React, { useState, useEffect } from "react";
import API from "../api/api";

export default function RecommendModal({ movie, onClose }) {
  const [users, setUsers] = useState([]);
  const [mode, setMode] = useState("private");

  const [toUserId, setToUserId] = useState("");
  const [genre, setGenre] = useState("");
  const [note, setNote] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const genres = [
    "Action", "Horror", "Comedy", "Drama",
    "Romance", "Sci-Fi", "Thriller", "Animation"
  ];

  // Filter users based on search
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Load user list for private mode
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    API.get("/auth/users")
      .then((res) => setUsers(res.data))
      .catch(() => {});
  }, []);

  // SEND PRIVATE RECOMMENDATION
  const sendPrivate = async () => {
    if (!toUserId) {
      alert("Please select a user.");
      return;
    }

    try {
      await API.post("/recs/send", {
        toUserId,
        tmdbId: movie.id,
        title: movie.title,
        poster: movie.poster_path,
        note,
      });

      alert("Private recommendation sent!");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to send private recommendation");
    }
  };

  // SEND GENRE RECOMMENDATION
  const sendToGenre = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in before recommending.");
      return;
    }

    if (!genre) {
      alert("Please select a genre.");
      return;
    }

    try {
      await API.post("/recs/public", {
        tmdbId: movie.id,
        title: movie.title,
        poster: movie.poster_path,
        note,
        genre: genre.toLowerCase(),
      });

      alert(`Added to ${genre} genre!`);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to send recommendation");
    }
  };

  return (
    <div className="modal">
      <div className="box">
        <h2>Recommend: {movie.title}</h2>

        {/* MODE SELECT */}
        <div style={{ marginTop: 10 }}>
          <label>
            <input
              type="radio"
              value="private"
              checked={mode === "private"}
              onChange={() => setMode("private")}
            />
            Private Recommendation
          </label>

          <br />

          <label>
            <input
              type="radio"
              value="genre"
              checked={mode === "genre"}
              onChange={() => setMode("genre")}
            />
            Recommend to Genre
          </label>
        </div>

        {/* ===========================
            SEARCHABLE USER SELECTOR
        ============================ */}
        {mode === "private" && (
          <div className="user-search-box">
            <input
              type="text"
              placeholder="Search user by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="user-search-input"
            />

            <div className="user-results">
              {filteredUsers.length === 0 && (
                <div className="user-result-item empty">No users found</div>
              )}

              {filteredUsers.map((u) => (
                <div
                  key={u._id}
                  className={`user-result-item ${
                    toUserId === u._id ? "selected" : ""
                  }`}
                  onClick={() => setToUserId(u._id)}
                >
                  <b>{u.name}</b>
                  <span>{u.email}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GENRE MODE UI */}
        {mode === "genre" && (
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 10 }}
          >
            <option value="">Select genre</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        )}

        {/* NOTE FIELD */}
        <textarea
          placeholder="Add a note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{ width: "100%", padding: 8, marginTop: 10, height: 70 }}
        />

        {/* BUTTONS */}
        <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
          <button onClick={onClose}>Cancel</button>

          {mode === "private" && <button onClick={sendPrivate}>Send Private</button>}

          {mode === "genre" && <button onClick={sendToGenre}>Add to Genre</button>}
        </div>
      </div>
    </div>
  );
}
