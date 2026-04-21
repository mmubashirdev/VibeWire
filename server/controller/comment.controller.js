let Comment = require("../models/comment.model");

let getAllComments = async (req,res)=>{
 try {
   let comments = await Comment.find({ postId: req.params.postId });
   return res.status(200).json(comments);
 } catch (err) {
   res.status(400).json({ message: "error loading comments", err });
 }
}
let createComment = async (req, res) => {
  try{

    let comment = await Comment.create({
      postOwner: req.user.id,
      postId: req.params.postId,
      text: req.body.text,
    });
    return res.status(201).json({ message: "comment added", comment });
  }catch(err){
    res.status(400).json({message:"error creating comment", err})
  }
};

let updateComment = async (req, res) => {
  try {
    let updatedComment = await Comment.findByIdAndUpdate(
      req.params.commentId,
      {
        text: req.body.text,
      },
      { new: true },
    );
    return res.status(200).json({ message: "Comment updated", updatedComment });
  } catch (err) {
    res.status(400).json({ message: "error updating comment", err });
  }
  };


let deleteComment = async (req,res)=>{
  try {
    await Comment.findByIdAndDelete(req.params.commentId);
    return res.status(200).json("Comment deleted successfully");
  } catch (err) {
    res.status(400).json({ message: "error deleting comment", err });
  }
}

module.exports = {
  getAllComments,
  createComment,
  updateComment,
  deleteComment

}