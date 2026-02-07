const {Router} = require("express");
const { Post } = require("../../db/models/post.model");
const { User } = require("../../db/models/user.model");
const { Sequelize } = require("sequelize");
const { Comment } = require("../../db/models/comment.model");

const createPost = async(postData) => {
const post = Post.build(postData);
const user = await User.findByPk(postData.userId)
if(!user) return {success:false, status:404, message:"User not found"}
console.log('user' ,user)
await post.save();
return {success:true, message: "Post created successfully.", status:200}


}

const findAllPosts = async() => {
    const posts = await Post.findAll({
        attributes: ['id', 'title'],
        include: [
            {model:User,
            attributes:['id', 'name']},
            {
                model: Comment,
                attributes:['id', 'content']
            }
        ]
    });
    return posts;
}

const findPostsCommentCount  = async() => {
    const posts = await Post.findAll({
        attributes: [
            'id','title', [Sequelize.fn('COUNT', Sequelize.col('Comments.id')),'commentCount']
        ],include: [
            {model:Comment,
            attributes: []}
        ], group: ['Post.id']
    })
    return posts
}
const deletePost = async(id, userId) => {
    const post = await Post.findByPk(id);
    console.log(post)
    if(!post) return {success:false, message:'Post not found', status:404}
    if(post.userId != userId) return {success:false, message:'You are not authorized to delete this post.', status:403}
    await Post.destroy({
        where: {id}
    })
    return {success:true, message:"Post deleted successfully", status:200}


}


module.exports = {createPost, findAllPosts, findPostsCommentCount, deletePost}