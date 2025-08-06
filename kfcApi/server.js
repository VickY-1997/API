import express from 'express'
import dotenv from 'dotenv'
import connectDB from './utils/db.js'
import AllRoutes from './routes/AllRoute.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 2025

app.use(express.json())
app.use('/api/', AllRoutes) 

app.listen(PORT, () => {
    connectDB()
    console.log(`The Server is running on PORT ${PORT}`)
}) 