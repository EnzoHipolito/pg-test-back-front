require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') })
const bcrypt = require('bcrypt')

function hashGenerator(password){
    return bcrypt.hash(password, Number(process.env.SALT_ROUNDS))
}

function compareHash(password, hash){
    return bcrypt.compare(password, hash)
}

module.exports = { hashGenerator, compareHash }