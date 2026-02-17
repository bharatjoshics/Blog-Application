const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");

// Register
exports.registerUser = asyncHandler(async (req, res) => {
    const { username, name, age, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      name,
      age,
      email,
      password: hash,
    });

    const token = jwt.sign(
      { email: user.email, userid: user._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    });
    req.flash("success", "User Registered successfully!");
    res.redirect("/profile");
});


// Login
exports.loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      { email: user.email, userid: user._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    });
    req.flash("success", "User LoggedIn successfully!");
    res.redirect("/profile");
});

// logout
exports.logoutUser = ((req, res) => {
  res.clearCookie("token");
  req.flash("success", "User LoggedOut successfully!");
  res.redirect("/");
});