export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Produit</th>
            <th>Prix (DH)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((p) => (
              <tr key={p.id} className="product-row">
                <td className="cell-id">#{p.id}</td>
                <td>
                  <div className="product-meta">
                    <div className="product-avatar">{p.nom?.slice(0, 1)?.toUpperCase()}</div>
                    <div>
                      <p className="product-name">{p.nom}</p>
                      <p className="product-ref">Réf. {String(p.id).padStart(3, "0")}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="price-chip">{Number(p.prix).toFixed(2)} DH</span>
                </td>
                <td className="cell-actions">
                  <button className="btn-edit" onClick={() => onEdit(p)}>Modifier</button>
                  <button className="btn-delete" onClick={() => onDelete(p.id)}>Supprimer</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="empty-state">
                <div>
                  <p className="empty-title">Aucun produit enregistré</p>
                  <p className="empty-subtitle">Ajoutez votre premier article pour démarrer.</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
