const mongoose=require('mongoose')
const userSchema=new mongoose.Schema({
    username:String,
    password:Number,
    email:String,
});


module.exports=mongoose.model('users',userSchema)