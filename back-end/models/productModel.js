import db from "../db.js";

export const getAllProducts = (callback) => {
  db.query("SELECT * FROM produits", callback);
};

export const addProduct = (nom, prix, callback) => {
  db.query("INSERT INTO produits (nom, prix) VALUES (?, ?)", [nom, prix], callback);
};

export const updateProduct = (id, nom, prix, callback) => {
  db.query("UPDATE produits SET nom=?, prix=? WHERE id=?", [nom, prix, id], callback);
};

export const deleteProduct = (id, callback) => {
  db.query("DELETE FROM produits WHERE id=?", [id], (deleteErr) => {
    if (deleteErr) return callback(deleteErr);

    db.query("SET @count = 0", (setErr) => {
      if (setErr) return callback(setErr);

      db.query(
        "UPDATE produits SET id = (@count := @count + 1) ORDER BY id",
        (updateErr) => {
          if (updateErr) return callback(updateErr);

          db.query("ALTER TABLE produits AUTO_INCREMENT = 1", callback);
        },
      );
    });
  });
};
