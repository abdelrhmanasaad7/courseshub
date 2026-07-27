const jwt = require("jsonwebtoken")

function auth (req,res,next){
try{
    const header=req.headers.authorization
    if(!header){
        return res.status(401).json({
            message:"No Token Found"
        })
    }
    const token=header.split(" ")[1]

    
        const decode=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decode
        next()
    }
    catch(err){
        res.status(401).json({
            message:"invalid token"
        })
    }
}
module.exports=auth
