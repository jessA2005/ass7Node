const {Sequelize} = require("sequelize");
const sequelize = new Sequelize("db_ass_7", "root","",{
    host:"localhost",
    dialect:"mysql"
})

function connectDB() {
    sequelize.authenticate().then(()=>{
        console.log("db connected successfully")
    }).catch(()=>{
        console.log("db connection failed")
    })
}

module.exports = {connectDB, sequelize}