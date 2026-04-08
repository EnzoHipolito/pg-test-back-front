const Usuario = require('../models/Usuario')
const { hashGenerator, compareHash } = require('../service/bcrypt.service')

const registrar = async (req,res) => {
    const valores = req.body

    const passwordCript = await hashGenerator(valores.password)

    try{
        const usuario = await Usuario.create({
            id: valores.id,
            username: valores.username,
            password: passwordCript
        })
        res.status(200).json({message: 'Usuario criado com sucesso!', usuario})

    }catch(err){
        console.error('Erro ao cadastrar usuario', err)
        res.status(500).json({message: 'Erro ao cadastrar usuario'})
    }
}

const logar = async (req,res) => {
    const { username, password } = req.body
    console.log(valores)

    try{
        const usuario = await Usuario.create(valores)
        res.status(200).json({message: 'Usuario criado com sucesso!', usuario})

    }catch(err){
        console.error('Erro ao cadastrar usuario', err)
        res.status(500).json({message: 'Erro ao cadastrar usuario'})
    }
}

const listar = async (req,res) => {
    try{
        const usuarios = await Usuario.findAll({raw: true})
        res.status(200).json(usuarios)

    }catch(err){
        console.error('Erro ao listar usuarios', err)
        res.status(500).json({message: 'Erro ao listar usuarios'})
    }
}

module.exports = {registrar, logar, listar}