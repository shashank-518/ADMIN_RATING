const express = require("express");
const router = express.Router();

const {
  createUser,
  listUsers,
  getUserById,
  createStore,
  listStores,
  adminDashboard
} = require("../Controllers/admin.controller.js");

const { verifyToken, allowRoles } = require("../Middleware/auth.middleware");



router.post("/users/create", createUser);


router.get("/users", listUsers);


router.get("/users/:id", getUserById);


router.post("/stores/create", createStore);


router.get("/stores", listStores);


router.get("/dashboard", adminDashboard);

module.exports = router;
