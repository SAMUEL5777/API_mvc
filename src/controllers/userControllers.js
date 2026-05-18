const {User} = require('../models');

//get all users
exports.getAll = async (req, res) => {
    const users = await user.findAll();
    res.json(users);
}

//post new user
exports.createUser = async (req, res) => {
    const {nome, email, senha} = req.body;
    const user = await User.create({nome, email, senha});
    res.json(user);
}
/delete/1
exports.delete =async(req,res)=>{ 
    const {id} = req.params;

    const user = await User.findByPk(id);

    if(!user){
        return res.status(404).json({message: 'User not found'});
    }
    await user.destroy();
    res.json({message: 'Usuario deletado com sucesso'});
}
 