const mongoose=require('mongoose')
async function connectWithMongoDB(url){
    return mongoose.connect(url)
}

module.exports= connectWithMongoDB