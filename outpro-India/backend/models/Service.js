import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    highlights: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);