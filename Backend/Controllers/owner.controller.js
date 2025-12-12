const pool = require("../Config/db.js");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");


exports.getUsersWhoRatedStore = async (req, res) => {
  const ownerId = req.user.userId; 

  try {
    
    const [storeRows] = await pool.query(
      "SELECT id, name FROM stores WHERE owner_id = ?",
      [ownerId]
    );

    if (storeRows.length === 0) {
      return res.status(404).json({ error: "No store found for this owner" });
    }

    const storeId = storeRows[0].id;

    
    const [ratings] = await pool.query(
      `
      SELECT 
        u.id AS user_id,
        u.name AS user_name,
        u.email AS user_email,
        r.rating,
        r.created_at 
      FROM ratings r
      JOIN users u ON u.id = r.user_id
      WHERE r.store_id = ?
      ORDER BY r.created_at DESC
      `,
      [storeId]
    );

    res.json({
      store_id: storeId,
      store_name: storeRows[0].name,
      ratings
    });

  } catch (err) {
    console.log("getUsersWhoRatedStore error:", err);
    res.status(500).json({ error: "Server error" });
  }
};


exports.getStoreAverageRating = async (req, res) => {
  const ownerId = req.user.userId;

  try {
    const [storeRows] = await pool.query(
      "SELECT id, name FROM stores WHERE owner_id = ?",
      [ownerId]
    );

    if (storeRows.length === 0) {
      return res.status(404).json({ error: "No store found for this owner" });
    }

    const storeId = storeRows[0].id;

    const [[data]] = await pool.query(
      `
      SELECT AVG(rating) AS average_rating, COUNT(*) AS total_ratings
      FROM ratings
      WHERE store_id = ?
      `,
      [storeId]
    );

    res.json({
      store_id: storeId,
      store_name: storeRows[0].name,
      average_rating: data.average_rating || 0,
      total_ratings: data.total_ratings
    });

  } catch (err) {
    console.log("getStoreAverageRating error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
