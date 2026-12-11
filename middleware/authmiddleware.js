import jwt from 'jsonebtoken';


const authMiddleware=(req, res, next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')){
             return res.status(401).json({
                 message:"Access denied. Token required"
             })
        }

        const token=authHeader.split('')[1];
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );
         req. user=decoded;
          next();


    
    }catch(error){
        res.status(5000).json({
             message:"Invalid or token expired"
        })
    }
}

export default authMiddleware;