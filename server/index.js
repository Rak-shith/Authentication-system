require('dotenv').config();
const express = require('express');
const userRoutes = require('./routes/userRoutes')
const logger = require('./middleware/logger')
// const mongoose = require("mongoose");
const cors = require("cors");
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())
app.use(logger)
app.use('/api/user', userRoutes)

app.get('/', (req,resp) => {
  resp.send("Server working")
})

// mongoose.connect(process.env.MONGODB_SECRET)
//   .then(() => console.log(`MongoDB connected...`))
//   .catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`)
})