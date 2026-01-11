import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: String,
    videoUrl: String,
    publicId: String,

    // 👀 VIEWS (NEW)
    views: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number, // seconds me
      default: 0,
    },

    // 👍 LIKES
    likes: [
      {
        userId: String,
      },
    ],

    // 👎 DISLIKES
    dislikes: [
      {
        userId: String,
      },
    ],

    // 💬 COMMENTS
    comments: [
      {
        userId: String,
        text: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Video", videoSchema);

