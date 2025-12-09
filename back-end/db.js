import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

// Create an initial connection without selecting a database
const serverConnection = mysql.createConnection({
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "", // Renseigne ton mot de passe MySQL si nécessaire
  multipleStatements: true,
});

// Database and table names
const DATABASE_NAME = process.env.MYSQL_DATABASE || "produits_db";
const TABLE_NAME = "produits";

// Ensure database and table exist, then export a connection bound to the database
let db;

serverConnection.connect((err) => {
  if (err) {
    console.error("❌ Erreur de connexion au serveur MySQL :", err);
    return;
  }

  console.log("✅ Connecté au serveur MySQL");

  const createDatabaseSql = `CREATE DATABASE IF NOT EXISTS \`${DATABASE_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`;

  serverConnection.query(createDatabaseSql, (dbErr) => {
    if (dbErr) {
      console.error("❌ Erreur lors de la création de la base :", dbErr);
      return;
    }

    // Switch to the database
    serverConnection.changeUser({ database: DATABASE_NAME }, (changeErr) => {
      if (changeErr) {
        console.error("❌ Erreur lors du changement de base :", changeErr);
        return;
      }

      const createTableSql = `
        CREATE TABLE IF NOT EXISTS \`${TABLE_NAME}\` (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nom VARCHAR(255) NOT NULL,
          prix DECIMAL(10,2) NOT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `;

      serverConnection.query(createTableSql, (tableErr) => {
        if (tableErr) {
          console.error("❌ Erreur lors de la création de la table :", tableErr);
          return;
        }

        console.log(`✅ Base '${DATABASE_NAME}' et table '${TABLE_NAME}' prêtes`);

        // Create and export the final connection bound to the database
        db = mysql.createConnection({
          host: process.env.MYSQL_HOST || "localhost",
          user: process.env.MYSQL_USER || "root",
          password: process.env.MYSQL_PASSWORD || "",
          database: DATABASE_NAME,
        });

        db.connect((connErr) => {
          if (connErr) {
            console.error("❌ Erreur de connexion à la base MySQL :", connErr);
          } else {
            console.log("✅ Connecté à la base de données MySQL !");
          }
        });
      });
    });
  });
});

export default {
  query(...args) {
    if (!db) {
      const callback = args[args.length - 1];
      if (typeof callback === "function") {
        callback(new Error("Connexion DB non initialisée"));
      } else {
        throw new Error("Connexion DB non initialisée");
      }
      return;
    }
    return db.query(...args);
  },
};
