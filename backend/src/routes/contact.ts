import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

// Submit contact form (public)
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Message received. We'll get back to you within 24 hours.",
      contactMessage,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all messages (admin)
router.get("/", protect, adminOnly, async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
