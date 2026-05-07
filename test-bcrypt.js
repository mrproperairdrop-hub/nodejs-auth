const bcrypt = require('bcrypt')

async function test() {
    const password = '123456'

    const hash = await bcrypt.hash(password, 10)
    console.log('hash :', hash)

    const hash2 = await bcrypt.hash(password, 10)
    console.log('hash :', hash2)

    const match = await bcrypt.compare(password, hash)
    console.log('match :', match)
}

test()