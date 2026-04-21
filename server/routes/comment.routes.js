let express = require("express");
let authMiddleware = require("../middleware/auth.middleware");
let commentController = require("../controller/comment.controller");

let commentRoutes = express.Router();

commentRoutes.get("/comments/:postId",authMiddleware,commentController.getAllComments);
commentRoutes.post("/create-comment/:postId",authMiddleware,commentController.createComment);
commentRoutes.put("/update-comment/:commentId",authMiddleware,commentController.updateComment);
commentRoutes.delete("/delete-comment/:commentId",authMiddleware,commentController.deleteComment);

module.exports = commentRoutes;
