const pool = require('./db')

async function test() {
    const result = await pool.query('SELECT * FROM users WHERE id = 2')
    console.log(result.rows[0])
}

test()

