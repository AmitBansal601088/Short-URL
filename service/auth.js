const jwt=require('jsonwebtoken')
const secretKey="amit123"
function setUser(user){
    return jwt.sign(user,secretKey)
}

function getUser(token){

    if(!token) return null

    try{
        return jwt.verify(token,secretKey)
    }
    catch(err){
        return null
    }
} 

module.exports={
    setUser,
    getUser,
}