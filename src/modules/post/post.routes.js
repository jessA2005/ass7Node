const postControllers = require("./post.controller");
const {Router} = require("express")
const router = Router();
router.post("/", postControllers.createPost);
router.delete("/:postId", postControllers.deletePost);
router.get("/details", postControllers.findAllPosts);
router.get("/", postControllers.findPostsCommentCount);
module.exports = {postRouters: router}