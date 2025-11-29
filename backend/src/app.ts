import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import adminAuthRoutes from "./routes/adminAuth"; // <-- Add this
import formRoutes from "./routes/formRoutes";
import submissionRoutes from "./routes/submissionRoutes";

// Load .env
dotenv.config();

// ====== DB Connection ======
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Error:", err);
    process.exit(1);
  }
};
connectDB();

// ====== App Init ======
const app = express();
app.use(cors());
app.use(express.json());

// ====== Routes ======
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/forms", formRoutes);
app.use("/api/submissions", submissionRoutes);

// ====== Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
