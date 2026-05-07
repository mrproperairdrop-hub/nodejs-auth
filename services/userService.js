const pool = require('../db')

async function getSearchService() {
    const result = await pool.query(
            'SELECT id, username, email, created_at, status, is_banned FROM users'
        )
        return {
            data: result.rows
        }
}

async function getSearchIdService(id) {
    const result = await pool.query(
            'SELECT id, username, email, created_at, status, is_banned FROM users WHERE id = $1',
            [id]           
        )
        
        if (result.rows.length === 0){
           return {
                        error: 'user not found',
                        status: 404
                }      
         }

        return {
                data: result.rows[0]
        }
}

async function getUserService(page, limit) {
    const offset = (page - 1) * limit

        const totalResult = await pool.query('SELECT COUNT(*) FROM users')
        const total = Number(totalResult.rows[0].count)

        const result = await pool.query(
            'SELECT id, username, email, created_at, status, is_banned FROM users ORDER BY id LIMIT $1 OFFSET $2',
            [limit, offset ]
        )

        const pages = Math.ceil(total/limit)


        return {data: result.rows,
                        page,
                        limit,
                        total,
                        pages   
                }
}

module.exports = {
    getUserService,
    getSearchService,
    getSearchIdService
}