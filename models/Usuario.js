const { DataTypes } = require('sequelize')
const db = require('../db/conn.js')

const Usuario = db.define('usuarios', {
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    username:{
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    password:{
        type: DataTypes.STRING(255),
        allowNull: false,
    }
},{
    timestamps: false,
    tableName: 'usuarios'
})

module.exports = Usuario;