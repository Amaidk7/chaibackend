require('dotenv').config()
const express = require('express')
const app = express()


app.get('/', (req, res) => {
  res.send('Amaid World!')
})

app.get('/login',(req,res)=>{
    res.send('login page')
})

app.get('/signup',(req,res)=>{
    res.send('signup page')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
