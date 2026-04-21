let express = require("express");
let authMiddleware = require("../middleware/auth.middleware");
let likeController = require("../controller/like.controller");
let likeRoutes = express.Router();

likeRoutes.get("/posts/:postId/likes", authMiddleware, likeController.getPostLikes);
likeRoutes.post("/posts/:postId/like", authMiddleware, likeController.toggleLike);

module.exports = likeRoutes;
