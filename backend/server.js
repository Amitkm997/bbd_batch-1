import express from 'express';
import studentRoute from './routes/studentRoute.js'
import companyRoute from './routes/companyRoute.js'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js';
import cors from 'cors';
const app=express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

dotenv.config();
connectDB();
app.use(express.json())
const PORT=process.env.PORT;

app.use('/student',studentRoute)
app.use('/company',companyRoute)

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
})
