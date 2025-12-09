import express from "express";
import { getAllProducts, addProduct, updateProduct, deleteProduct } from "../models/productModel.js";

const router = express.Router();

router.get("/", (req, res) => {
  getAllProducts((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { nom, prix } = req.body;
  addProduct(nom, prix, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, nom, prix });
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nom, prix } = req.body;
  updateProduct(id, nom, prix, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id, nom, prix });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  deleteProduct(id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Produit supprimé avec succès !" });
  });
});

export default router;
