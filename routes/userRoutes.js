import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from JsonWebtoken;
import User from '../models/User.js';




 const router=express.Router();


 router,post('/register',async(req,res)=>{
     try{
        const{name,email,password}=req.body;
        const existingUser=await User.findOne(
            {email});
            if(existingUser){
                return res.status(400).json({
                    message:"User alresdy exists"
                })

            }
            const hashedPassword=await bcrypt.hash(passwoord,10);
            const user=new User({
         name,email,password:hashedPassword
            });
            await user.save();
             res.status(201).json({
                 message:"Registration succesfull"
             })
     }catch(error){
        res.status(500).json({
            message:error.message
        })
     }
 })

 //login

router.post('/login',async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
      return res.status(401).json({
        message:"Invalid email or password"
      })
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
      return res.status(401).json({
        message:"Invalid email or password"
      })
    };


    const token=jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn:process.env.JWT_EXPIRES_IN || '1h'}
    );

    res.json({
      message:"Login successful",
      token
    });


  }catch(error){
    res.status(500).json({
      message:error.message
    })
  }

})

router.get('/profile',authMiddleware,async(req,res)=>{
   try{
     const user=await User.findById(req.user.id).select('-password');
     if(!user){
      return res.status(404).json({
         message:"User not Found "
      })
     }
     res.json({
       message:"Profile accessed succesfully",
       user
     })
   }catch(error){
    res.status(500).json({
       message:error.message
    })
   }
})

 export default router;