const pool = require("../Config/db.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");


exports.signup = async (req, res) => {
  const { name, email, password, address } = req.body;

  try {
    
    if (!name || name.length < 20 || name.length > 60) {
      return res.status(400).json({ error: "Name must be 20–60 characters" });
    }
    if (!email) return res.status(400).json({ error: "Email required" });

    const passwordRegex = /^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        error: "Password must be 8–16 chars, include uppercase & special char",
      });
    }

    
    const [exists] = await pool.query("SELECT id FROM users WHERE email = ?", [
      email,
    ]);
    if (exists.length > 0)
      return res.status(400).json({ error: "Email already registered" });

    
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, 'USER')",
      [name, email, hashedPassword, address]
    );

    res.json({ message: "Signup successful", userId: result.insertId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password)
      return res.status(400).json({ error: "Email & password required" });

    
    const [rows] = await pool.query(
      "SELECT id, name, email, password, role FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0)
      return res.status(400).json({ error: "Invalid credentials" });

    const user = rows[0];

    
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ error: "Invalid email or password" });

    
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role, 
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role, 
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};


exports.updatePassword = async (req, res) => {
  // console.log(req.user);
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.userId; 

  

  try {
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Both fields are required" });
    }

    
    const passwordRegex = /^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/;
    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        error: "New password must be 8–16 chars, include uppercase & special char",
      });
    }

   
    const [rows] = await pool.query(
      "SELECT password FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0)
      return res.status(404).json({ error: "User not found" });

    const storedHash = rows[0].password;

    
    const isMatch = await bcrypt.compare(currentPassword, storedHash);

    if (!isMatch) {
      return res.status(400).json({ error: "Current password is incorrect" });
    }

    
    const newHash = await bcrypt.hash(newPassword, SALT_ROUNDS);

    
    await pool.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [newHash, userId]
    );

    res.json({ message: "Password updated successfully" });

  } catch (err) {
    console.log("updatePassword error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
