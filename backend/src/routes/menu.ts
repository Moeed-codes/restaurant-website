import { Router } from "express";
import MenuItem from "../models/MenuItem.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

// Get all menu items (public)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Get single menu item (public)
router.get("/:id", async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      res.status(404).json({ message: "Item not found" });
      return;
    }
    res.json(item);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Create menu item (admin)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Update menu item (admin)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      res.status(404).json({ message: "Item not found" });
      return;
    }
    res.json(item);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete menu item (admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ message: "Item not found" });
      return;
    }
    res.json({ message: "Item deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
