const { Post } = require("../../db/models/post.model");
const { User } = require("../../db/models/user.model");
const postServices = require("./post.service");
const createPost = async(req,res) => {
        const result= await postServices.createPost(req.body);
        return res.status(result.status).json({message: result.message});
}

const deletePost = async (req, res) => {
    const {postId} = req.params
    const {userId} = req.body
    console.log("userId: ", userId)
    try{
    const result = await postServices.deletePost(postId, userId);
    console.log("restu: ", result)
    return res.status(result.status).json(result.message)
    } catch(error) {
        console.log(error)
        res.status(500).json({message: "error deleting post"})
            

    }
}

const findAllPosts = async(req, res) => {
    const result = await postServices.findAllPosts();
    return res.status(200).json(result);
}
const findPostsCommentCount = async(req,res) => {
    const result = await postServices.findPostsCommentCount();
    return res.status(200).json(result);
}

module.exports = {createPost, deletePost, findAllPosts, findPostsCommentCount}
