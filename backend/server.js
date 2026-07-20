import express from 'express';
import studentRoute from './routes/studentRoute.js'
const app=express();

app.use('/student',studentRoute) // application level middleware

app.listen(5000,()=>{
    console.log("server running on port 5000")
})