const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Recommendation = require("../models/Recommendation");

/* =====================================
   1. SEND PRIVATE RECOMMENDATION
   ===================================== */
router.post("/send", auth, async (req, res) => {
  try {
    const { toUserId, tmdbId, title, poster, note } = req.body;

    if (!toUserId || !tmdbId || !title) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const rec = new Recommendation({
      fromUser: req.user.id,
      toUser: toUserId,
      tmdbId,
      title,
      poster: poster || "",
      note: note || "",
      isPublic: false,
      genre: null
    });

    await rec.save();
    res.json({ msg: "Recommendation sent", rec });

  } catch (err) {
    console.error("RECS SEND ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =====================================
   2. GET PRIVATE INBOX
   ===================================== */
router.get("/inbox", auth, async (req, res) => {
  try {
    const recs = await Recommendation.find({ toUser: req.user.id })
      .populate("fromUser", "name email")
      .sort({ createdAt: -1 });

    res.json(recs);
  } catch (err) {
    console.error("RECS INBOX ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =====================================
   3. GET PUBLIC RECOMMENDATIONS BY GENRE
   ===================================== */
router.get("/genre/:genre", async (req, res) => {
  try {
    const genre = req.params.genre.toLowerCase();

    const recs = await Recommendation.find({
      isPublic: true,
      genre
    })
      .populate("fromUser", "name email")
      .sort({ createdAt: -1 });

    res.json(recs);

  } catch (err) {
    console.error("GENRE FEED ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =====================================
   4. RESPOND TO PRIVATE RECOMMENDATION
      ACCEPT → Save
      REJECT → DELETE
   ===================================== */
router.post("/respond/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const rec = await Recommendation.findOne({
      _id: req.params.id,
      toUser: req.user.id
    });

    if (!rec) return res.status(404).json({ msg: "Recommendation not found" });

    // Reject → Delete recommendation completely
    if (status === "rejected") {
      await Recommendation.findByIdAndDelete(req.params.id);
      return res.json({ msg: "Recommendation rejected & deleted" });
    }

    // Accept → Update status only
    rec.status = "accepted";
    await rec.save();

    res.json({ msg: "Recommendation accepted" });

  } catch (err) {
    console.error("RECS RESPOND ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =====================================
   5. POST PUBLIC GENRE RECOMMENDATION
   ===================================== */
router.post("/public", auth, async (req, res) => {
  try {
    const { tmdbId, title, poster, note, genre } = req.body;

    if (!tmdbId || !title || !genre) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const rec = new Recommendation({
      fromUser: req.user.id,
      toUser: null,
      isPublic: true,
      genre: genre.toLowerCase(),
      tmdbId,
      title,
      poster: poster || "",
      note: note || ""
    });

    await rec.save();

    res.json({ msg: "Public recommendation posted!", rec });

  } catch (err) {
    console.error("PUBLIC POST ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =====================================
   6. DELETE PUBLIC RECOMMENDATION
   ===================================== */
router.delete("/public/:id", async (req, res) => {
  try {
    const rec = await Recommendation.findByIdAndDelete(req.params.id);

    if (!rec) {
      return res.status(404).json({ msg: "Recommendation not found" });
    }

    res.json({ msg: "Recommendation deleted" });

  } catch (err) {
    console.error("DELETE PUBLIC ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
