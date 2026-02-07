const { Post } = require("../../db/models/post.model");
const { User } = require("../../db/models/user.model");
const commentServices = require("./comment.service");

const createComments = async(req,res) => {
const result = await commentServices.createComments(req.body.comments)
res.status(result.status).json({message: result.message});
}

const updateComment = async(req, res) => {
    const {userId, content} = req.body
    const {commentId} = req.params
    const result = await commentServices.updateComment(commentId, userId, content)
    res.status(result.status).json({message: result.message});
}

const findSpecificComment = async(req, res) => {
    const result = await commentServices.findSpecificComment(req.body)
        res.status(result.status).json(result);

}

const findByWord = async(req,res) => {
    const {word} = req.query
    const result  = await commentServices.findByWord(word)
    res.status(result.status).json(result)
}
const findMostRecent = async(req,res) => {
    const {postId} = req.params
    const result = await commentServices.findMostRecent(postId)
    res.json(result)

}

const getByPk = async(req,res) => {
    const {id} = req.params
    const result = await commentServices.getByPk(id);
    result.success ? res.status(result.status).json(result.comment): res.status(result.status).json({message: result.message})
}

module.exports = {createComments, updateComment, findSpecificComment, findByWord, findMostRecent, getByPk}