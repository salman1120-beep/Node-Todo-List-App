const express = require('express')
const ejs = require('ejs')
const todoListController = require('./controllers/todoListController')
const path = require('path')

const app = express()

app.set('view engine','ejs')

app.use(express.static(path.join(__dirname , './Public')))

todoListController(app)
app.listen(3000)