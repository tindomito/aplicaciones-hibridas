const User = require('../models/UsuarioModel.js');

const newUser = async( request, response ) =>{
    const { nombre, email, password, foto} = request.body;
    // es igual a 
    /*  
    const nombre = request.body.nombre;
    const email = request.body.email;
    const password = request.body.password;
    const foto = request.body.foto;*/
    const usuario = new User({ nombre, email, password, foto});
    await usuario.save();
}

const listUsers = async (request, response) =>{
    const usuarios = await User.find();
    response.json(usuarios);
}

module.exports = { newUser, listUsers }