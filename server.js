import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { protect, adminOnly } from "./middleware/auth.js";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";


dotenv.config();

const app = express();

// ✅ Middleware — CORS pehle hona chahiye
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000","https://fey-crm.netlify.app"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
}));
app.use(express.json());
app.use("/api/test", testRoutes);

// ✅ MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error ❌", err));

// ✅ Basic test route
app.get("/", (req, res) => {
  res.send("Server Running on 3001 🔥");
});

app.use("/api/auth", authRoutes);

// ✅ Lead Schema
const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  organization: String,
  interest: String
}, { timestamps: true });

const Lead = mongoose.model("Lead", leadSchema);

// ✅ CREATE Lead
app.post("/api/leads", async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({
      success: true,
      data: lead
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// ✅ GET all Leads — duplicate hata diya, sirf yeh ek rakha
app.get("/api/leads", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: leads.length,
      data: leads
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE Lead
app.delete("/api/leads/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ UPDATE Lead
app.put("/api/leads/:id", async (req, res) => {
  try {
    const updated = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Analytics: Leads per Day — protected
app.get("/api/analytics/leads-per-day", protect, adminOnly, async (req, res) => {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ Analytics: Interest Category — protected
app.get("/api/analytics/interest-category", protect, adminOnly, async (req, res) => {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: "$interest",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ PORT 3001
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});