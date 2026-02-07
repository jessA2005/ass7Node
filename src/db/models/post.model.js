const { DataTypes, Model } = require("sequelize");
const {sequelize} = require("..");
const { User } = require("./user.model");
class Post extends Model{};
Post.init({
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type:DataTypes.TEXT,
        allowNull: false
    }
}, {
    sequelize, modelName: 'Post',paranoid:true
})


User.hasMany(Post,{
    foreignKey:{
        name:"userId"
    }
})
Post.belongsTo(User, {
    foreignKey: "userId"
})

console.log(Post === sequelize.models.Post)
module.exports = {Post}