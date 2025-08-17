import express from 'express'
import connectDB from './config/db.js';
import passport from 'passport'
import apiRouter from './routes/index.js';
import cors from 'cors'
import initializePassport from './config/passport.js';
import cookieParser from 'cookie-parser';

const app = express()
const port = 3000


connectDB();
initializePassport()
app.use(passport.initialize())
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/api/v1', apiRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
