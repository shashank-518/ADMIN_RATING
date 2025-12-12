const pool = require("../Config/db");


exports.getAllStores = async (req, res) => {
  const userId = req.user.userId;
  const { name, address } = req.query;

  let query = `
    SELECT 
      s.id,
      s.name,
      s.address,
      (SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id) AS average_rating,
      (SELECT r.rating FROM ratings r WHERE r.store_id = s.id AND r.user_id = ?) AS user_rating
    FROM stores s
    WHERE 1=1
  `;

  const params = [userId];

  if (name) {
    query += " AND s.name LIKE ?";
    params.push(`%${name}%`);
  }

  if (address) {
    query += " AND s.address LIKE ?";
    params.push(`%${address}%`);
  }

  try {
    const [stores] = await pool.query(query, params);
    res.json({ stores });

  } catch (err) {
    console.log("getAllStores error:", err);
    res.status(500).json({ error: "Server error" });
  }
};



exports.submitRating = async (req, res) => {
  const userId = req.user.userId;
  const { store_id, rating } = req.body;

  try {
    if (!store_id || !rating)
      return res.status(400).json({ error: "Store ID and rating required" });

    if (rating < 1 || rating > 5)
      return res.status(400).json({ error: "Rating must be between 1–5" });

    const [existing] = await pool.query(
      "SELECT id FROM ratings WHERE user_id = ? AND store_id = ?",
      [userId, store_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: "You already submitted rating. Use update API." });
    }

    
    await pool.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
      [userId, store_id, rating]
    );

    res.json({ message: "Rating submitted successfully" });

  } catch (err) {
    console.log("submitRating error:", err);
    res.status(500).json({ error: "Server error" });
  }
};



exports.updateRating = async (req, res) => {
  const userId = req.user.userId;
  const { store_id, rating } = req.body;

  try {
    if (!store_id || !rating)
      return res.status(400).json({ error: "Store ID and rating required" });

    if (rating < 1 || rating > 5)
      return res.status(400).json({ error: "Rating must be between 1-5" });

    
    const [existing] = await pool.query(
      "SELECT id FROM ratings WHERE user_id = ? AND store_id = ?",
      [userId, store_id]
    );

    if (existing.length === 0) {
      return res.status(400).json({ error: "You haven't submitted rating yet" });
    }

    
    await pool.query(
      "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
      [rating, userId, store_id]
    );

    res.json({ message: "Rating updated successfully" });

  } catch (err) {
    console.log("updateRating error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getStoreById = async (req, res) => {
  const { id } = req.params;

  try {
    const [store] = await pool.query(
      "SELECT id, name FROM stores WHERE id = ?",
      [id]
    );

    if (store.length === 0) {
      return res.status(404).json({ error: "Store not found" });
    }

    res.json(store[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getStoreRatingById = async (req, res) => {
  const { id } = req.params;

  try {
    const [store] = await pool.query(
      "SELECT id, rating FROM ratings WHERE id = ?",
      [id]
    );

    if (store.length === 0) {
      return res.status(404).json({ error: "Rating Not done" });
    }

    res.json(store[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

