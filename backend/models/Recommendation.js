const mongoose = require('mongoose');

const RecSchema = new mongoose.Schema(
  {
    fromUser: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },

    // PRIVATE recommendation
    toUser: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      default: null 
    },

    // Movie info
    tmdbId: { type: String, required: true },
    title: { type: String, required: true },
    poster: { type: String, default: "" },
    note: { type: String, default: "" },

    // PUBLIC recommendation
    isPublic: { type: Boolean, default: false },

    // For public genre-based browsing
    genre: { type: String, default: null }, 

    // For private recommendations only
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'none'],
      default: 'none'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recommendation', RecSchema);
