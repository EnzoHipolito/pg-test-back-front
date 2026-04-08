require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') })
const { Sequelize } = require('sequelize')

const db = new Sequelize(process.env.DB_BASE, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT
})

// db.authenticate()
// .then(() => {
//     console.log('Conectado ao banco de dados com sucesso!')
// })
// .catch((err) => {
//     console.error('Erro ao conectar ao banco de dados.', err)
// })

module.exports = db;