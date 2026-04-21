let jwt = require("jsonwebtoken");

let verifyToken = async (req,res,next)=>{
 
  let token = req.cookies.accessToken;
  try{
    let decoded = jwt.verify(token,"TOPSECRET");
    req.user = decoded;
    console.log(req.user);  
    next();
  }catch(error){
    return res.status(401).send(`Invalid token ${error}`);
  }
}


module.exports = verifyToken;