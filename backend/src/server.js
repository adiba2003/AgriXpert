import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// Connect databases
import "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import marketplaceRoutes from "./routes/marketplaceRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import errorHandler, { notFound } from "./middleware/errorHandler.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "2mb" }));

// Health check
app.get("/", (_req, res) => res.send("🚀 AgriXpert API Running..."));
app.get("/api/health", (_req, res) =>
  res.json({
    success: true,
    service: "AgriXpert API",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  })
);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", marketplaceRoutes);
app.use("/api/product", productRoutes); // Legacy cart compatibility
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/resources", resourceRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

export default app;
