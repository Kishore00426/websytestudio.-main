import express from "express";
import cors from "cors";
import helmet from "helmet";
import router from "./routes/index.js";
import { connectDB } from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("trust proxy", 1);

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

async function initDB() {
  try {
    await connectDB();
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.error("Retrying in 10 seconds...");
    setTimeout(initDB, 10000);
  }
}

initDB();

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
