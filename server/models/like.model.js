let mongoose = require("mongoose");

let likeSchema = mongoose.Schema({
  postId:{
    type : mongoose.Schema.Types.ObjectId,
    ref: "Post"
  },
  userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
})

let Like = mongoose.model("Like",likeSchema);

module.exports = Like;