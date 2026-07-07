const jwt = require('jsonwebtoken')

//required
const requireAuth = (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token){
        return res.status(401).json({ msg: 'Not authenticated'})
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err){
            return res.status(403).json({ msg: 'Invalid or expired token'})
        }
        req.user =  decoded
        next()
    })
}

//authorization
const requireAdmin = (req, res, next) => {
    if(req.user.role != 'admin'){
        return res.status(403).json({ msg: 'Admin only'})
    }
    next()
}

module.exports = { requireAuth, requireAdmin}