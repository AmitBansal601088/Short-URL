const express=require('express')
const router=express.Router()
const {handleGenerateShortenedUrl,handleGetAnalytics}=require('../Controllers/url.js')
router.post('/',handleGenerateShortenedUrl)
router.get('/analytics/:shortId',handleGetAnalytics)
module.exports=router