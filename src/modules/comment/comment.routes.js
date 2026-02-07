const commentControllers = require("./comment.controller")
const {Router} = require("express")
const router = Router();

router.post("/", commentControllers.createComments);
router.patch("/:commentId", commentControllers.updateComment);
router.post("/find-or-create", commentControllers.findSpecificComment);
router.get("/search", commentControllers.findByWord);
router.get("/newest/:postId", commentControllers.findMostRecent);
router.get("/details/:id", commentControllers.getByPk)

module.exports = {commentRouter : router}