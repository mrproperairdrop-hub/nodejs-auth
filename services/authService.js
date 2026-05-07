const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../db')

const JWT_SECRET = process.env.JWT_SECRET

async function registerUserService(username, email, password) {

            const existingUser = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        )

        if (existingUser.rows.length > 0){
            return{
                        error: 'user already exists',
                        status: 400
                }
        }
        
        const passwordHash = await bcrypt.hash(password, 10)

            await pool.query(
                'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)',
                [username, email, passwordHash]
            )
        
        return{
            message: 'data received'
        }
}    

async function loginUserService(email, password) {    
    const result = await pool.query(
                    'SELECT * FROM users WHERE email = $1',
                    [email]
                )

                if (result.rows.length === 0){
                    return {
                        error: 'user not found',
                        status: 404
                    }
                }

                const user = result.rows[0]

                const isMatch = await bcrypt.compare(password, user.password_hash)

                if (!isMatch) {
                    return {
                        error: 'invalid passsword',
                        status: 400
                    }
                }

                const token = jwt.sign(
                    {
                        id: user.id,
                        email: user.email
                    },
                    JWT_SECRET,
                    {
                        expiresIn: '1h'
                    }
                )

                return {
                    token
                }
            }      

async function getMeService(userId) {
        const result = await pool.query(
            'SELECT id, username, email, created_at,status, is_banned FROM users WHERE id = $1',
            [userId]
        )

        if(result.rows.length === 0){
            return {
                        error: 'user not found',
                        status: 404
                }
            }

            return{
                user: result.rows[0]
            }
        }    

async function deleteUserService(email, password) {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        )

        if(result.rows.length === 0){
            return {
                        error: 'user not found',
                        status: 404
                }
        }

        const user = result.rows[0]

        const isMatch = await bcrypt.compare(password, user.password_hash)

        if(!isMatch){
            return {
                        error: 'invalid password',
                        status: 400
                }
        }

        await pool.query(
                'DELETE FROM users WHERE id = $1',
                [user.id]
            )

        return{
            message: 'user deleted'
        }
    }                

module.exports = {
    loginUserService,
    registerUserService,
    getMeService,
    deleteUserService
}    