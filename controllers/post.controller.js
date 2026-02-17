const Post = require("../models/post");
const User = require("../models/user");
const asyncHandler = require("../utils/asyncHandler");


// Home Page

exports.homePage = asyncHandler(async (req, res) => {
    let userid = undefined;
    const posts = await Post.find()
      .populate("user")
      .populate("comments.user");
      
      if(req.user)
        userid = req.user._id;
  
    res.render("index", { posts, user: req.user || null, userid });
});


// Create Post

exports.createPost = asyncHandler(async (req, res) => {
    const { title, content } = req.body;

    const post = await Post.create({
      user: req.user._id,
      title,
      content,
    });

    await User.findByIdAndUpdate(req.user._id, {
      $push: { posts: post._id },
    });

    req.flash("success", "Post created successfully!");
    res.redirect("/profile");
});


// Edit and Update Post

exports.editPost = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);

    // Optional security check
    if (post.user.toString() !== req.user._id.toString()) {
      return res.redirect("/");
    }

    res.render("edit", { post });
});

exports.updatePost = asyncHandler(async (req, res) => {
    const { title, content } = req.body;

    const post = await Post.findById(req.params.id);

    // Security Check
    if (post.user.toString() !== req.user._id.toString()) {
      return res.redirect("/");
    }

    post.title = title;
    post.content = content;

    await post.save();
    req.flash("success", "Post updated successfully!");
    res.redirect("/profile");
});


// Delete Post

exports.deletePost = asyncHandler(async (req, res) => {

    const post = await Post.findById(req.params.postid);
    await post.deleteOne();  // modern way

    req.flash("success", "Post deleted successfully!");
    res.redirect("/profile");
});


// Like or Dislike Post

exports.likePost = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);

    const userId = req.user._id.toString();

    const index = post.likes.findIndex(id => id.toString() === userId);

    let liked;

    if (index === -1) {
      post.likes.push(userId);
      liked = true;
    } else {
      post.likes.splice(index, 1);
      liked = false;
    }

    await post.save();

    res.json({
      liked,
      likesCount: post.likes.length
    });
  });



// New Comment

exports.newComment = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);
    
    post.comments.push({
      user: req.user._id,
      text: req.body.text,
    });

    await post.save();
    req.flash("success", "Comment added successfully!");
    res.redirect("/");
});


// Edit and Update Comment

exports.editComment = asyncHandler(async (req, res) => {
    const { postid, commentid } = req.params;

    const post = await Post.findById(postid);

    const comment = post.comments.id(commentid);

    if (!comment) return res.redirect("back");

    // Security check
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.redirect("back");
    }

    res.render("editComment", { post, comment });
});


exports.updateComment = asyncHandler(async (req, res) => {
    const { postid, commentid } = req.params;

    const post = await Post.findById(postid);

    const comment = post.comments.id(commentid);

    comment.text = req.body.text;

    await post.save();
    req.flash("success", "Comment Updated successfully!");
    res.redirect("/");
});


// Delete Comment

exports.deleteComment = asyncHandler(async (req, res) => {
    const { postid, commentid } = req.params;

    const post = await Post.findById(postid);

    const comment = post.comments.id(commentid);

    comment.deleteOne();  // modern way

    await post.save();
    req.flash("success", "Comment deleted successfully!");
    res.redirect("/");
});