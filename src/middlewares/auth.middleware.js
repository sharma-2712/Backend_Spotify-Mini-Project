const jwt=require("jsonwebtoken")

async function authArtist(req,res,next){
    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role!=="artist"){
            return res.status(403).json({
            message:"You Don't have Access to Create an Album"
        })}
        
        req.user=decoded;
        
        next()


    }catch(err){
        console.log(err);
        return res.status(401).json({
            message:"Unathorized"
        })
    }
}

async function authUser(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
        try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role!=="user" && decoded.role!=="artist"){
            return res.status(403).json({
            message:"Invalid User "
        })}
        
        req.user=decoded;
        
        next()


    }catch(err){
        console.log(err);
        return res.status(401).json({
            message:"Unathorized"
        })
    }

    
}
module.exports={authArtist,authUser}