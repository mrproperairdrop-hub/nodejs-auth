const jwt = require('jsonwebtoken')

const JWT_SECRET = 'super_secret_key_123'

function authMiddleware(req, res, next){
    try{
        const authHeader = req.headers.authorization

        if (!authHeader){
            return res.status(401).json({error: 'token required'})
        }

        const token = authHeader.split(' ')[1]

        if(!token){
        return res.status(401).json({error: 'invalid token format'})
        }

        const decoded = jwt.verify(token, JWT_SECRET)

        req.user = decoded

        next()
    } catch (err){
        console.error(err)
        return res.status(401).json({error: 'invalid or expired token'})
    }
}

module.exports = authMiddleware