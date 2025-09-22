import express from "express";
import Proposal from "../models/proposal.js";

const router = express.Router();

// Create a proposal
router.post("/", async (req, res) => {
  try {
    const proposal = new Proposal(req.body);
    await proposal.save();
    res.json(proposal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read all proposals
router.get("/", async (req, res) => {
  try {
    const proposals = await Proposal.find()
      .populate("freelancerId", "name skills")
      .populate("projectId", "title description");
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read a single proposal by ID
router.get("/:id", async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id)
      .populate("freelancerId", "name skills")
      .populate("projectId", "title description");
    if (!proposal) return res.status(404).json({ error: "Proposal not found" });
    res.json(proposal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a proposal
router.put("/:id", async (req, res) => {
  try {
    const updatedProposal = await Proposal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedProposal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a proposal
router.delete("/:id", async (req, res) => {
  try {
    await Proposal.findByIdAndDelete(req.params.id);
    res.json({ message: "Proposal deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
