const express=require('express')
const mongoose=require('mongoose')
const cookieParser=require('cookie-parser')
const path=require('path')
const connectWithMongoDB=require('./connections.js')
const {restrictUserWithLoggedIn,checkAuth}=require('./Middlewares/auth.js')
const URL=require('./Models/url.js')
const userRoute=require('./Routes/user.js')
const urlRoute=require('./Routes/url.js')
const staticRoute=require('./Routes/staticRouter.js')

const app=express();
const PORT=8001

//Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())
app.set('view engine','ejs')
app.set('views',path.resolve('./views'))
//MongoDB connect
connectWithMongoDB('mongodb://127.0.0.1:27017/shorten-URL')
.then(()=>console.log('MongoDB connected'))
.catch((e)=>console.log('Error in connecting Database',e))


//Route
app.use('/url',restrictUserWithLoggedIn ,urlRoute)
app.use('/user',userRoute)

//SSR
app.use('/',checkAuth,staticRoute)

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId 
    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: new Date().toLocaleString(undefined,{
                        weekday:'long',
                        year:'numeric',
                        month:'long',
                        day:'numeric'
                    })
                }
            }
        },
        { new: true }
    )
    if (!entry) {
        return res.status(404).send("Short URL not found")
    }
    return res.redirect(entry.redirectURL)
})



app.listen(PORT,()=>console.log('Server Started'))