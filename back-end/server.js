import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// ⚡ Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Routes
app.use("/api/produits", productRoutes);

// 🔹 Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur backend sur http://localhost:${PORT}`));
