const User=require('../Models/user.js')
const { v4: uuidv4} = require('uuid');
const {setUser,getUser}=require('../service/auth.js')
async function handleUserSignup(req,res){
    const {name,email,password} = req.body
    await User.create({
        name:name,
        email:email,
        password:password
    })

    return res.redirect('/login')   //After signing up return user to home page for login
}
async function handleUserLogin(req,res){
    const {email,password} = req.body
    const user=await User.findOne({email,password})
    if(!user) return res.render('login',{
        error:"Enter Correct Email or Password"
    })
    const token=setUser({
        _id: user._id,
        email: user.email
    })  
    res.cookie('uid',token)
    console.log("User:", user)
    return res.redirect('/')   //After signing up return user to home page for login
}
module.exports={
    handleUserSignup,
    handleUserLogin
}