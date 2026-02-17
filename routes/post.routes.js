const express = require("express");
const router = express.Router();
const { requireAuth, checkUser, requireAuthLike } = require("../middlewares/auth.middleware");
const { 
  likePost, createPost, deletePost, editPost, updatePost,
  newComment, editComment, updateComment, deleteComment, homePage } = require("../controllers/post.controller");


//HomePage
router.get("/", checkUser, homePage);

//Posts
router.post("/create", requireAuth, createPost);

router.post("/delete/:postid", requireAuth, deletePost);

router.post("/like/:id", requireAuthLike, likePost);

router.get("/edit/:id", requireAuth, editPost);

router.post("/update/:id", requireAuth, updatePost);

//Comments
router.post("/comment/:id", requireAuth, newComment);

router.get("/commentEdit/:postid/:commentid", requireAuth, editComment);

router.post("/commentUpdate/:postid/:commentid", requireAuth, updateComment);

router.post("/commentDelete/:postid/:commentid", requireAuth, deleteComment);

module.exports = router;