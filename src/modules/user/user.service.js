const {Router} = require("express");
const { User } = require("../../db/models/user.model");
const router = Router();
const addUser = async(userData) => {
    const {email} = userData
    const existingUser = await User.findOne({where:{email}})
    if(existingUser) return {success:false, message: "Email already exists."}

const user = User.build(userData);
await user.save();
return {success:true, message: "User added successfully."}
}

const upsertUser = async(id, data) => {
    const user = await User.findByPk(id);
    if(user) await user.update(data, {validate:false})
    else await User.create({id,...data}, {validate:false})
return {message: "User created or updated successfully"}
}

const findUserByEmail = async(email) => {
const user = await User.findOne({where: {email}})
return user;
}

const findUserById = async(id) => {
    const user = await User.findByPk(id, {
        attributes: {exclude: ['role']}
    });
    return user;
}
const deleteUser = async(id) => {
    const user = findUserById(id);
    if(user) await User.destroy({
        where: {
            id
        }
    })
    return user
}
module.exports = {addUser, upsertUser, findUserByEmail, findUserById, deleteUser}