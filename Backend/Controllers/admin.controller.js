const pool = require("../Config/db.js");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");

exports.createUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;

  try {
    if (!["ADMIN", "USER", "OWNER"].includes(role)) {
      return res.status(400).json({ error: "Invalid role selected" });
    }

    const [exists] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (exists.length > 0) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, address, role]
    );

    res.json({ message: "User created successfully", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.listUsers = async (req, res) => {
  const { name, email, address, role } = req.query;

  let query = "SELECT id, name, email, address, role FROM users WHERE 1=1";
  const params = [];

  if (name) {
    query += " AND name LIKE ?";
    params.push(`%${name}%`);
  }
  if (email) {
    query += " AND email LIKE ?";
    params.push(`%${email}%`);
  }
  if (address) {
    query += " AND address LIKE ?";
    params.push(`%${address}%`);
  }
  if (role) {
    query += " AND role = ?";
    params.push(role);
  }

  try {
    const [users] = await pool.query(query, params);
    res.json({ users });
  } catch (err) {
    console.error("listUsers error:", err);
    res.status(500).json({ error: "Server error" });
  }
};


exports.getUserById = async (req, res) => {
  const userId = req.params.id;

  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, address, role FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = rows[0];

    if (user.role === "OWNER") {
      const [ratingData] = await pool.query(
        `
          SELECT AVG(r.rating) AS average_rating
          FROM ratings r
          JOIN stores s ON s.id = r.store_id
          WHERE s.owner_id = ?
        `,
        [userId]
      );

      user.average_rating = ratingData[0].average_rating || 0;
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.createStore = async (req, res) => {
  const { name, owner_id } = req.body;

  try {
    const [owner] = await pool.query(
      "SELECT email, address, role FROM users WHERE id = ?",
      [owner_id]
    );

    if (owner.length === 0) {
      return res.status(400).json({ error: "Owner not found" });
    }

    if (owner[0].role !== "OWNER") {
      return res
        .status(400)
        .json({ error: "Owner ID must belong to a STORE OWNER" });
    }

    const ownerEmail = owner[0].email;
    const ownerAddress = owner[0].address;

    const [result] = await pool.query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)",
      [name, ownerEmail, ownerAddress, owner_id]
    );

    res.json({ message: "Store created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};


exports.listStores = async (req, res) => {
  const { name, address } = req.query;

  let query = `
    SELECT 
      s.id, s.name, s.email, s.address, s.owner_id,
      (SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id) AS average_rating
    FROM stores s
    WHERE 1 = 1
  `;

  const params = [];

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
    res.status(500).json({ error: "Server error" });
  }
};

exports.adminDashboard = async (req, res) => {
  try {
    const [[userCount]] = await pool.query(
      "SELECT COUNT(*) AS total_users FROM users"
    );
    const [[storeCount]] = await pool.query(
      "SELECT COUNT(*) AS total_stores FROM stores"
    );
    const [[ratingCount]] = await pool.query(
      "SELECT COUNT(*) AS total_ratings FROM ratings"
    );

    res.json({
      total_users: userCount.total_users,
      total_stores: storeCount.total_stores,
      total_ratings: ratingCount.total_ratings,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
