let Like = require("../models/like.model");

let getPostLikes = async (req,res)=>{
  try{
    let totalLikesOfPost = await Like.countDocuments(req.params.postId);
    return res.status(200).json({totalLikesOfPost});
  }catch(err){
    res.status(400).json({message:"error getting post likes"});
  }
}

let toggleLike = async (req,res)=>{
  try{
    let isLiked = await Like.findOne({userId:req.user._id,postId:req.params.postId})
    if(isLiked){
      await Like.findByIdAndDelete(isLiked._id);
      return res.status(200).json({message:"Post unliked"})
    }
    
    await Like.create({userId: req.user._id,postId:req.params.postId})
    res.status(200).json({message:"Post Liked"})

  }catch(err){
    res.status(400).json({message:"unable to toggle like", err});
  }
}

module.exports = {
  getPostLikes,
  toggleLike
}