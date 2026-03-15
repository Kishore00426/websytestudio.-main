import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema(
  {
    image: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    role: { type: String },
    instagram: { type: String },
    linkedin: { type: String },
    others: { type: String },
    isVisible: { type: Boolean, default: true },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
  },
  { timestamps: true }
);

export const Team = mongoose.model("Team", TeamSchema);
