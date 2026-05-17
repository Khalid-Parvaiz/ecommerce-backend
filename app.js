const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt');
const app = express()
app.use(cors())
app.use(express.json())


const port = process.env.PORT || 4000

app.get('/', (req, res) => {
    res.send("hello world")
})

let users = []

app.get('/users', (req, res) => {
    res.json(users)
})

app.post('/signUp', (req, res) => {
    console.log(req.body)
    const { firstName, lastName, age, nationality, email, password } = req.body
    const isExist = users.find((user) => user.email === email)
    if (isExist) {
        res.status(400).json({ message: 'Email is already exist' })
    }
    const passwordHash = bcrypt.hashSync(password, 10)
    users.push({
        firstName: firstName,
        lastName: lastName,
        age: age,
        nationality: nationality,
        email: email,
        password: passwordHash
    })
    res.status(201).json({ message: 'user added successfully' })
})

app.post('/login', (req, res) => {
    console.log(req.body)
    res.status(200).json({message:'user is login'})
})

app.listen(port, () => {
    console.log('server is running on port ' + port)
})