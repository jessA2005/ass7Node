const {addUser, upsertUser, findUserByEmail, findUserById, deleteUser} = require("./user.service")
const signup = async (req,res) => {
    try {
        const result = await addUser(req.body)
        res.json(result);
    }
    catch(error) {
        res.status(400).json({error:error.message})
    }
}

const updateOrCreate = async(req,res)=> {
    try {
        const result = await upsertUser(req.params.id, req.body);
        res.json(result);
    }
    catch(error) {
        res.status(500).json({error: error.message})
    }
}

const getByEmail = async (req, res)=> {
    try {
        const user = await findUserByEmail(req.query.email)
        if (!user) return res.json({message:"no user found"});
        res.json({user});
    }
    catch(error) {
        res.status(500).json({error: error.message})
    }
}

const getById = async (req, res)=> {
    try {
        const user = await findUserById(req.params.id)
        if (!user) return res.json({message:"no user found"});
        res.json({user});
    }
    catch(error) {
        res.status(500).json({error: error.message})
    }
}

const deleteUserById = async(req,res) => {
    try {
        const user = await deleteUser(req.params.id)
        if (!user) return res.json({message:"no user found"});
        res.status(200).json({message: "user deleted successfully"});
    }
    catch(error) {
        res.status(500).json({error: error.message})
    }
}

module.exports = {
    signup, updateOrCreate, getByEmail, getById, deleteUserById
}