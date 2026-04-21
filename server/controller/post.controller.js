let Post = require("../models/post.model");

let createPost = async (req, res) => {
  console.log(req.file);
  let { title, caption } = req.body;
  let image = req.file.filename;
  let post = await Post.create({ postOwner: req.user._id, title, image, caption });

  const io = req.app.get("io");
  io.emit("post-created",post);

  return res.status(201).json({ message: "post create", post });

};

let getAllPosts = async (req, res) => {
  let posts = await Post.find();
  return res.status(200).json(posts);
};

let updatePost = async (req, res) => {
  try {
    let { title, image, caption } = req.body;
    let updatedPost = await Post.findByIdAndUpdate(req.params.postId, {
      title,
      image,
      caption,
      
    },{new:true});

    return res.status(200).json({ message: "Post updated", updatedPost });
  } catch (err) {
    res.status(400).json({ message: "Error updating the post", err });
  }
};

let deletePost = async (req, res) => {
  try {
    let postId = req.params.postId;
    await Post.findByIdAndDelete(postId);

    return res.status(200).json({
      message: `The post with post Id ${postId} has been deleted successfully`,
    });
  } catch (err) {
    res.status(400).json({ message: "Error deleting the post", err });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
};
