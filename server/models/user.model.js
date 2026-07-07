const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema =  new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    passwordHash: {type: String, required: true},
    email: String,
    role: {type: String, enum: ['admin', 'user'], default: 'user'},
    status: {type: Boolean, default: true}
}, {timestamps: true})

userSchema.pre('save', async function () {
    if (!this.isModified('passwordHash')){
        return 
    }
    const salt = await bcrypt.genSalt(10)
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt)
   
})

const User = mongoose.model('User', userSchema)
module.exports = User