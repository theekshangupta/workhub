import mongoose from "mongoose";

const freelancerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  skills: { type: [String], default: [] },
  bio: { type: String, default: "" }
}, { timestamps: true });

const Freelancer = mongoose.model("Freelancer", freelancerSchema);
export default Freelancer;
