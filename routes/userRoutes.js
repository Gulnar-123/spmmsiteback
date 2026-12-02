const express = require("express");

const router = express.Router();
//===================================
//GETTING FUNCTIONS from controller
//===================================
const {
    register,
    login,
    allusers,
    searchuser
} = require("../controllers/userController");
// ==========================================
// REGISTER
// POST /api/auth/register
// ==========================================
router.post("/register", register);
// ==========================================
// LOGIN
// POST /api/auth/login
// ==========================================

router.post("/login", login);

// ==========================================
// GETTING ALL Users
// GET /api/auth/users
// ==========================================

router.get("/users", allusers)

// ==========================================
// SEARCHING A USER
// GET /api/auth/users/:email
// ==========================================

router.get("/users/:email", searchuser)

// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;