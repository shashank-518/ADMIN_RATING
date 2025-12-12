const express = require("express");
const router = express.Router();
const { signup, login, updatePassword } = require("../Controllers/auth.controller");
const {verifyToken} = require("../Middleware/auth.middleware.js")

router.post("/signup", signup);


router.post("/login", login);

router.post("/updatePassword",verifyToken ,updatePassword)

module.exports = router;
