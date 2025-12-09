import React, { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";
import Modal from "./components/Modal";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const API_URL = "http://localhost:5000/api/produits";

  const loadProducts = useCallback(async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  }, [API_URL]);

  // 🔹 Charger les produits
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const totalValue = useMemo(
    () => products.reduce((sum, product) => sum + Number(product.prix || 0), 0),
    [products],
  );

  const handleAdd = async (product) => {
    await axios.post(API_URL, { nom: product.nom, prix: Number(product.prix) });
    await loadProducts();
    setIsModalOpen(false);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    await loadProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleUpdate = async (updatedProduct) => {
    await axios.put(`${API_URL}/${updatedProduct.id}`, {
      nom: updatedProduct.nom,
      prix: Number(updatedProduct.prix),
    });
    await loadProducts();
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-eyebrow">Gestion catalogue</div>
        <h1>Produits modernes, aperçu instantané.</h1>
        <p className="hero-subtitle">
          Centralisez vos références, organisez vos prix, gagnez du temps sur la mise à jour des
          informations clés.
        </p>
        <div className="hero-stats">
          <div className="hero-card">
            <span className="label">Produits</span>
            <strong>{products.length}</strong>
          </div>
          <div className="hero-card">
            <span className="label">Valeur totale</span>
            <strong>{totalValue.toFixed(2)} DH</strong>
          </div>
        </div>
      </header>

      <main className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Inventaire</p>
            <h2>Liste des produits</h2>
            <p className="muted">
              Retrouvez l’ensemble de vos références, modifiez un prix ou supprimez une ligne en un
              clic.
            </p>
          </div>
          <button className="btn-add" onClick={() => setIsModalOpen(true)}>
            + Ajouter un produit
          </button>
        </div>

        <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
      </main>

      {isModalOpen && (
        <Modal onClose={closeModal}>
          <ProductForm onSubmit={editingProduct ? handleUpdate : handleAdd} editingProduct={editingProduct} />
        </Modal>
      )}
    </div>
  );
}
