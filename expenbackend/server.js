import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import expensesRouter from "./expenses.js";

dotenv.config();
const app = express();
app.use(cors({
  origin: "http://localhost:3000",   // your React app
  methods: ["GET", "POST", "DELETE"],
  credentials: true
}));


app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use("/api/expenses", expensesRouter);

app.get("/", (req, res) => res.send("Expense Tracker API"));

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();

