const {
    signup, updateOrCreate, getByEmail, getById, deleteUserById
} = require('./user.controller')
const {Router} = require("express")
const router = Router();


router.post('/signup', signup)
router.put('/:id', updateOrCreate)
router.get('/by-email', getByEmail)
router.get('/:id', getById)
router.delete("/:id", deleteUserById)
module.exports = {router}