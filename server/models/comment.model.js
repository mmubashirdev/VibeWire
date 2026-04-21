let mongoose = require("mongoose");

let commentSchema = mongoose.Schema({
  postOwner:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  postId:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Post"
  },
  text:{
    type: String
  }
})

let Comment = mongoose.model("Comment", commentSchema);

module.exports = Comment;