let express = require("express");
let postController = require("../controller/post.controller");
let authMiddleware = require("../middleware/auth.middleware");
let upload = require("../middleware/upload");

let routes = express.Router();

routes.get("/posts",authMiddleware,postController.getAllPosts);
routes.post("/create-post",authMiddleware,upload.single("image"),postController.createPost);
routes.put("/edit-post/:postId",authMiddleware, upload.single("image"),postController.updatePost);
routes.delete("/delete-post/:postId",authMiddleware,postController.deletePost);

module.exports = routes;