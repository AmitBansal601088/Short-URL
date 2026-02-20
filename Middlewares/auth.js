const {getUser}=require('../service/auth.js')
function restrictUserWithLoggedIn(req,res,next){
    const uid = req.cookies?.uId;
    if(!uid) return res.redirect('/login')
    const user=getUser(uid)
    console.log(user)
    if(!user) return res.redirect('/login')
        console.log("UID:", uid)
    req.user=user
    next()
}
async function checkAuth(req,res,next){
    const uid = req.cookies?.uId;
    const user=getUser(uid)
    req.user=user
    next()
}
module.exports={
    restrictUserWithLoggedIn,
    checkAuth
}