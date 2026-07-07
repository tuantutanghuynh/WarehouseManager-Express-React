const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { body, validationResult} = require('express-validator')
const User = require('../models/user.model')

router.post('/register', [
    body('username')
        .trim().notEmpty().withMessage('Username is required'),
    body('password')
        .isLength({ min:6 }).withMessage('Password must be at least 6 characters')
], async (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({msg: errors.array()[0].msg, errors: errors.array() })
    }

    try {
        const { username, password, email } = req.body

        const existed = await User.findOne({ username })
        if(existed){
            return res.status(400).json({ msg: 'Username already taken'})
        }
        const newUser = new User({
            username,
            passwordHash: password,
            email
        })
        await newUser.save()

        res.status(201).json({msg: 'Registration successful'})
    } catch (err) {
        next(err)
    }
})

router.post('/login', async (req, res, next) => {
    try{
        const {username, password} =req.body

        const user = await User.findOne({ username })
        if(!user){
            return res.status(401).json({ msg: 'Invalid username of password'})
        }
        if(!user.status){
            return res.status(403).json({ msg: 'This account has been blocked'})
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash)
        if(!isMatch){
            return res.status(401).json({ msg: 'Invalid username or password'})
        }

        const token = jwt.sign(
            {userId: user._id, username: user.username, role: user.role},
            process.env.JWT_SECRET,
            { expiresIn: '12h'}
        )

        res.json({ token, user: { id: user._id, username: user.username, role: user.role}})
    }catch (err) {
        next(err)
    }
})

module.exports = router