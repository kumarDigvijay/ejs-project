const express = require('express')
const app = express()
const port = 3000

//middleware
app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/form', (req, res) => {
    res.render('form', { message: null })
})

app.post('/submit', (req, res) => {
    // res.send(req.body.myName)
    const name = req.body.myName
    const message = `hello, ${name} you are submited the form`
    res.render('form', { message: message })
})
app.get('/table', (req, res) => {
    let users = [
        { name: "digvijay kumar", age: 23, status: 'developer' },
        { name: "digvijay kumar", age: 23, status: 'developer' },
        { name: "digvijay kumar", age: 23, status: 'developer' },
        { name: "digvijay kumar", age: 23, status: 'developer' },
    ]
    res.render('table',{users})
})
app.get('/about', (req, res) => {
    let users = [
        { name: "digvijay", age: 23, status: 'developer' },
        { name: "digvijay", age: 23, status: 'developer' },
        { name: "digvijay", age: 23, status: 'developer' },
        { name: "digvijay", age: 23, status: 'developer' },
    ]
    res.render('about', { users })
})
app.post('/submit', (req, res) => {
    const { name, email } = req.body
    // console.log(`Name: ${name}, Email: ${email}`)
    // res.send(`Received the data: Name - ${name}, Email - ${email}`)
    const message = `you submted form`
    res.render('form', message)
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})