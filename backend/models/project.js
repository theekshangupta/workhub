import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  budget: { type: Number, default: 0 },
  client: { type: String, required: true }
}, { timestamps: true });

const Project = mongoose.model("Project", projectSchema);
export default Project;
