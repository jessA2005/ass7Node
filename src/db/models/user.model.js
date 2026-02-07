const { DataTypes } = require("sequelize");
const {sequelize} = require("..");

function checkNameLength(user) {
    if(user.name && user.name.length<=2) throw new Error("Name must be greater than 2 characters.")
}
const User = sequelize.define('users', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail:true,
           
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(value) {
                if(value.length <6) throw new Error("password must be greater than 6 characters.")
            }
        }
    },
    role: {
        type: DataTypes.ENUM('user','admin'),
        defaultValue:'user'
    }


}, {
    hooks: {
        beforeCreate: checkNameLength
    }
})

// await User.create({});

module.exports = {User}