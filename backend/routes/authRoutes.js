const express = require("express");
const {register,login,homeRoutes,logout,getMe} =require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const authRoutes = express.Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/welcome", authMiddleware, homeRoutes);
authRoutes.post("/logout", authMiddleware, logout);
authRoutes.get("/me", authMiddleware, getMe);

module.exports = authRoutes;