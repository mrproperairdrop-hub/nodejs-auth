require('dotenv').config()
const express = require('express')
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')

const app = express()
const PORT = process.env.PORT


app.use(express.static('public'))
app.use(express.json())

app.use(authRoutes)
app.use(userRoutes)

app.listen(PORT, () => {
  console.log('server running on http://localhost:' + PORT);
});