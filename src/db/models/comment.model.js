const { DataTypes, Model } = require("sequelize");
const {sequelize} = require("..");
const { User } = require("./user.model");
const { Post } = require("./post.model");
class Comment extends Model{};
Comment.init({
    content: {
        type:DataTypes.TEXT,
        allowNull: false
    }
    
}, {
    sequelize, modelName: 'Comment'
})

Comment.belongsTo(User, {
    foreignKey:{
        name:"userId"
    }
})
User.hasMany(Comment, {
    foreignKey:"userId"
})

Comment.belongsTo(Post, {
    foreignKey:{
        name:"postId"
    }
})
Post.hasMany(Comment, {
    foreignKey:"postId"
})
module.exports = {Comment}