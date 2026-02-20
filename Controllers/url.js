const {nanoid}=require('nanoid')
const URL=require('../Models/url.js')
async function handleGenerateShortenedUrl(req,res){
    const body=req.body
    console.log(`body:${body}`)
    if(!body.url) return res.status(400).json({Error:"Please enter the correct URL "})
    const shortId=nanoid(8); //return length 8 id
    await URL.create({
        shortId:shortId,
        redirectURL:body.url,
        visitHistory:[],
        CreatedBy:req.user._id
    })
    return res.render('home',{
        id:shortId
    })
    // res.status(201).json({id:shortId})
}
async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId
    const result= await URL.findOne({shortId})
    return res.status(200).json(`TotalClicks:${result.visitHistory.length}`)
}
module.exports={
    handleGenerateShortenedUrl,
    handleGetAnalytics
}