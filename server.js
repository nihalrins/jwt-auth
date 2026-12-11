import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';


dotenv.config();
 application.use(express.json());

 application.use('/api/users',userRoutes);

 mongoose.connect(process.env.MONGO_URI)
 .thenn(()=>{
     console.log('MONGODB connected');
     application.listen(process.env,prompt,()=>{
         console.log(`server running at http://localhost:${process.env.PORT}`)
     })
 })

 .catch((error)=>{
     console.log(" Database connection failed:",error.message)
 });