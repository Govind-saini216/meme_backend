import Video from "../Modal/VideoUploadeModel.js";
import cloudinary from "cloudinary";


export const VideoUploade = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file not received",
      });
    }

    const video = await Video.create({
      title,
      videoUrl: req.file.path,     // Cloudinary URL
      publicId: req.file.filename, // Cloudinary public_id
    });

    res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      video,
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/* ===================== 📥 GET ALL VIDEOS ===================== */
// export const getVideos = async (req, res) => {
//   const videos = await Video.find().sort({ createdAt: -1 });
//   res.json({
//     success: true,
//     videos,

//   });
//   console.log("vidoe", videos)
// };

export const getVideos = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const skip = parseInt(req.query.skip) || 0;

    const videos = await Video.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      videos,
    });

    console.log(`Videos Skip: ${skip}, Limit: ${limit}`);
  } catch (error) {
    console.error("Error fetching videos", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};




/* ===================== 🗑 DELETE VIDEO ===================== */
export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ success: false, message: "Video not found" });
    }

    // 🔥 Cloudinary se delete
    await cloudinary.v2.uploader.destroy(video.publicId, {
      resource_type: "video",
    });

    // 🔥 DB se delete
    await video.deleteOne();

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};




// 👀 INCREASE VIDEO VIEW
export const increaseVideoView = async (req, res) => {
  try {
    const { id } = req.params;

    const video = await Video.findByIdAndUpdate(
      id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      views: video.views,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update views",
    });
  }
};
