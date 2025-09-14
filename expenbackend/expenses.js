import express from "express";
import Expense from "../models/Expense.js";
import mongoose from "mongoose";

const router = express.Router();

// GET /api/expenses -> fetch all
router.get("/", async (req, res) => {
  try {
    const { category, startDate, endDate } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/expenses -> add new
router.post("/", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    if (!title || amount == null || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const expense = new Expense({
      title,
      amount,
      category,
      date: date ? new Date(date) : new Date()
    });
    const saved = await expense.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/expenses/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    await Expense.findByIdAndDelete(id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Optional Bonus: GET /api/expenses/summary -> total by category
router.get("/summary/by-category", async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);
    res.json(summary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
