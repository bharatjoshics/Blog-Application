require("dotenv").config();
const connectDB = require("./config/db");
connectDB();

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const { checkUser } = require("./middlewares/auth.middleware");

const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");
const userRoutes = require("./routes/user.routes");

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());

/* 🔥 IMPORTANT – use checkUser globally BEFORE routes */
app.use(checkUser);

app.use(
  session({
    secret: "yourSecretKey",
    resave: false,
    saveUninitialized: false
  })
);

app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});


/* Routes */
app.use("/", authRoutes);
app.use("/", postRoutes);
app.use("/", userRoutes);

module.exports = app;