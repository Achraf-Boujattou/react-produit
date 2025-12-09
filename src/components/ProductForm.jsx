import { useState, useEffect } from "react";

export default function ProductForm({ onSubmit, editingProduct }) {
  const [formData, setFormData] = useState({ nom: "", prix: "" });

  useEffect(() => {
    if (editingProduct) setFormData(editingProduct);
  }, [editingProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nom || !formData.prix) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    onSubmit({ ...formData, prix: Number(formData.prix) });
    setFormData({ nom: "", prix: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form modern-form">
      <div className="modal-header">
        <h2 className="modal-title">
          {editingProduct ? "Modifier le produit" : "Ajouter un produit"}
        </h2>
      </div>

      <div className="form-row">
        <label htmlFor="nom">Nom</label>
        <input
          id="nom"
          type="text"
          name="nom"
          placeholder="Ex: Produit A"
          value={formData.nom}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <label htmlFor="prix">Prix (DH)</label>
        <input
          id="prix"
          type="number"
          name="prix"
          placeholder="Ex: 199.99"
          step="0.01"
          value={formData.prix}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingProduct ? "Mettre à jour" : "Ajouter"}
        </button>
      </div>
    </form>
  );
}
