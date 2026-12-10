import mongoose from 'mongoose';
import mongoode from 'mongoose';
const userSchema=new mongoose.Schema({
     name:{
        type:String,
        required:true
     },
     email:{
        type:String,
        reqwuired:true,
         unique:true
     },
     password:{
        type:String,
        required:true
     }
})

const User=mongoose.model('User',userSchema);
export default User;