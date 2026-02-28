require('dotenv').config()

const express = require('express')
const app = express()

const PORT = process.env.PORT || 4000

app.get('/', (req, res) => {
   res.send('hello world!')
})

app.get('/twitter', (req, res) => {
    res.send("shivanshdotcom")
})

app.get('/login', (req, res) => {
    res.send('<h1>Please login at my project</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>gauri pandey @btechpeattack</h2>")
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})