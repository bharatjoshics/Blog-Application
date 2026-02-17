const jwt = require("jsonwebtoken");
const User = require("../models/user");

const checkUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userid);

      req.user = user || null;
    } catch (error) {
      req.user = null;
    }
  } else {
    req.user = null;
  }

  next();
};

const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userid);

    if (!user) {
      res.clearCookie("token");
      return res.redirect("/login");
    }

    req.user = user;  // ✅ Now full user document
    
    next();
  } catch (error) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
};

const requireAuthLike = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ redirect: "/login" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userid);

    if (!user) {
      res.clearCookie("token");
      return res.status(401).json({ redirect: "/login" });
    }

    req.user = user;
    next();

  } catch (error) {
    res.clearCookie("token");
    return res.status(401).json({ redirect: "/login" });
  }
};



const optionalAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userid).select("username");

    req.user = user ? user.username : null;

    next();
  } catch (error) {
    req.user = null;
    next();
  }
};

module.exports = { requireAuth, optionalAuth, checkUser, requireAuthLike };