const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors());
app.use(express.json())

// routes
const router = require('./routes/main.routes')
app.use('/', router)

const errorHandler = require('./middlewares/error.middleware')
app.use(errorHandler)

module.exports = app