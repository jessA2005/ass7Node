const {Router} = require("express");
const { Post } = require("../../db/models/post.model");
const { User } = require("../../db/models/user.model");
const { Sequelize, Op } = require("sequelize");
const { Comment } = require("../../db/models/comment.model");

const createComments = async(commentsData) => {
    try{
const comments =await Comment.bulkCreate(commentsData)
return {success:true, message: "comments created.", status:200}
} catch(error) {
    return {success:false, message: "error creating comments.", status:500}
}
}

const findByWord = async(word) => {
    try{
const {count, rows} = await Comment.findAndCountAll({
    where: {
        content: {
            [Op.like]: `%${word}%`
        }
    }
})
return {success:true, comments:rows, count:count, status:200}
} catch(error) {
    return {success:false, message: "error searching for comments", status:500}
}
}

const findSpecificComment  = async(details) => {
    // let message = ""
    // const comment = Comment.findOne({where: {postId: details.postId, userId: details.userId, content:details.content}})
    try{
    const comment = await Comment.findOrCreate({where: {postId: details.postId, userId: details.userId, content:details.content}})
    return {success:true, comment: comment, status:200}
    } catch(error) {return {success:false,status:500, message:error}}
}
const updateComment = async(id, userId, newContent) => {
    const comment = await Comment.findByPk(id);
    console.log(comment)
    if(!comment) return {success:false, message:'comment not found', status:404}
    if(comment.userId != userId) return {success:false, message:'You are not authorized to update this comment.', status:403}
    await comment.update({
        content: newContent
    })
    return {success:true, message:"Comment updated", status:200}


}

const findMostRecent  = async(postId) =>{
    try{
const post = await Post.findByPk(postId)
if(!post) return {success:false, status:404, message:"No post found"}
const comments = await Comment.findAll({where: { postId}, order:[['createdAt', 'DESC']], limit:3})
return {success:true, comments:comments}
} catch(error) {return {success:false, message:"error retrieving comments", status:500, error:error}}
}

const getByPk = async(pk) => {
    const comment = await Comment.findByPk(pk, {
        include: [
            {
                model: User,
                attributes: ['id', 'name', 'email']
            },
            {
                model: Post,
                attributes: ['id', 'title', 'content']
            }
        ]
    })

    if(!comment) {
        return {success:false, message: "no comment found.", status:404}
    }
    return {success:true, comment: comment, status:200}
}

module.exports = {createComments, findByWord, findSpecificComment, updateComment, findMostRecent, getByPk}