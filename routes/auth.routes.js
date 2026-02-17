const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser } = require("../controllers/auth.controller");

// GET register
router.get("/register", (req, res) => res.render("register"));

// GET login
router.get("/login", (req, res) => res.render("login"));


router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/logout", logoutUser);

module.exports = router;