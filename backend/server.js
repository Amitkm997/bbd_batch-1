import express from 'express';
import studentRoute from './routes/studentRoute.js'
const app=express();
const port=5000;

app.use('/student',studentRoute)

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
})
