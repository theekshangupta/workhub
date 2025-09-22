import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
  freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: "Freelancer", required: true },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
  coverLetter: { type: String, default: "" }
}, { timestamps: true });

const Proposal = mongoose.model("Proposal", proposalSchema);
export default Proposal;
