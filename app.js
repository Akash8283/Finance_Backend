const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors());
app.use(express.json())

// routes
const router = require('./routes/main.routes')
app.use('/api', router)

const errorHandler = require('./middlewares/error.middleware')
app.use(errorHandler)

app.get('/', (req, res) => {
  res.send('Finance Backend API is running 🚀');
})

module.exports = app