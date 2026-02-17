const User = require("../models/user");
const asyncHandler = require("../utils/asyncHandler");

// Profile Route

exports.getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)
      .populate("posts");
    res.render("profile", { user });
});


// Profile Pic Upload

exports.uploadProfilePic = asyncHandler(async (req, res) => {

    await User.findByIdAndUpdate(req.user._id, {
      profilepic: req.file.filename,
    });

    res.redirect("/profile");
});