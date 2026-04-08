require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') })
const jwt = require('jsonwebtoken')
const SECRET_KEY = process.env.SECRET_KEY

function generateToken(payload) {
    return jwt.sign(payload, SECRET_KEY, {expiresIn: '3h'})
}

function verifyToken(token) {
    return jwt.verify(token, SECRET_KEY)
}

module.exports = { generateToken, verifyToken }