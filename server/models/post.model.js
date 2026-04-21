let mongoose = require("mongoose");

let postSchema = mongoose.Schema({
  postOwner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  title :{
    type: String
  },
  image:{
    type: String
  },
  caption:{
    type: String
  }
})

let Post = mongoose.model("Post",postSchema);

module.exports = Post;