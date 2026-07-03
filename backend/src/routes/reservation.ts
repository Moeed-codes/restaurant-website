import { Router } from "express";
import Reservation from "../models/Reservation.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

// Create reservation (public)
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, guests, date, time, occasion, specialRequests } = req.body;

    if (!name || !phone || !email || !guests || !date || !time) {
      res.status(400).json({ message: "Missing required fields" });
      return;
    }

    const reservation = await Reservation.create({
      name, phone, email, guests, date, time, occasion, specialRequests,
    });

    res.status(201).json({
      message: "Reservation created successfully",
      reservation,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all reservations (admin)
router.get("/", protect, adminOnly, async (_req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Update reservation status (admin)
router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!reservation) {
      res.status(404).json({ message: "Reservation not found" });
      return;
    }
    res.json(reservation);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
