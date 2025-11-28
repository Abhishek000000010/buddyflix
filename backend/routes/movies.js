const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// Save movie (idempotent)
router.post('/save', async (req, res) => {
  try {
    const { tmdbId, title, poster, year } = req.body;

    let movie = await Movie.findOne({ tmdbId });

    if (!movie) {
      movie = new Movie({ tmdbId, title, poster, year });
      await movie.save();
    }

    res.json(movie);

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
