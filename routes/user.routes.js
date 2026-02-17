const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middlewares/auth.middleware");
const upload = require("../config/multerconfig");
const { getProfile, uploadProfilePic } = require("../controllers/user.controller");


router.get("/profile", requireAuth, getProfile);

router.post("/uploadProfilePic", requireAuth, upload.single("profilepic"), uploadProfilePic);

module.exports = router;