const express = require('express')
const app = express()
const cors = require('cors')
const usuarioController = require('./controller/user.controller')

const db = require('./db/conn')
const PORT = 3000

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended: true}))

app.post('/registrar', usuarioController.registrar)

db.sync()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor iniciado no endereco: http://localhost:${PORT}`)
    })
})
.catch((err) => {
    console.error('Erro ao iniciar o servidor', err)
})