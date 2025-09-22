import express from "express";
import Freelancer from "../models/Freelancer.js";
const router = express.Router();

// Test endpoint
router.get("/test", (req, res) => {
  res.json({ message: "Freelancer API is working!", timestamp: new Date() });
});

// Create freelancer
router.post("/", async (req, res) => {
  try {
    console.log("Creating freelancer:", req.body); // Debug log
    const freelancer = new Freelancer(req.body);
    await freelancer.save();
    console.log("Freelancer created:", freelancer); // Debug log
    res.json(freelancer);
  } catch (err) {
    console.error("Error creating freelancer:", err);
    res.status(500).json({ error: err.message });
  }
});

// Read freelancers
router.get("/", async (req, res) => {
  try {
    const freelancers = await Freelancer.find();
    console.log("Found freelancers:", freelancers); // Debug log
    res.json(freelancers);
  } catch (err) {
    console.error("Error fetching freelancers:", err);
    res.status(500).json({ error: err.message });
  }
});

// Update freelancer
router.put("/:id", async (req, res) => {
  try {
    const updated = await Freelancer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error("Error updating freelancer:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete freelancer
router.delete("/:id", async (req, res) => {
  try {
    await Freelancer.findByIdAndDelete(req.params.id);
    res.json({ message: "Freelancer deleted" });
  } catch (err) {
    console.error("Error deleting freelancer:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
