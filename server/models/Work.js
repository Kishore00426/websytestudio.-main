import mongoose from "mongoose";

const WorkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    planTitle: { type: mongoose.Schema.Types.ObjectId, ref: "Plans", required: true },
    description: { type: String, required: true },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
    page: { type: String },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export const Work = mongoose.model("Work", WorkSchema);
