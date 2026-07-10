// app.js
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Đã kết nối MongoDB'))
  .catch(err => console.log('Lỗi kết nối:', err))

app.use(cors())
app.use(express.json())

// Route sẽ require ở đây từ ngày 2 trở đi — tạm để trống dòng này
const apiAuthRouter = require('./routes/api.auth')
app.use('/api/auth', apiAuthRouter)

const apiGoodsRouter = require('./routes/api.goods')
app.use('/api/goods', apiGoodsRouter)


app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.statusCode || 500).json({ msg: err.message || 'Lỗi server' })
})

module.exports = app
