const jwt = require("jsonwebtoken");
const signInUser = require("../services/signinService");

const signInPost = async(req,res)=>{
    const {email,password} = req.body
    try{
        const query = await signInUser(email,password);
    const token = jwt.sign({
        userId: query.id
    },
    process.env.JWT_SECRET,
    {expiresIn:"48h"}
);


res.json({
    message:"user login successfully",
    token,
    query: {
    id: query.id,
    name: query.name,
    email: query.email
}
})

    }catch(err){
    res.status(err.statusCode||500).json({
        message:err.statusCode ? err.message : "Internal Server error"
    });
    }


}

module.exports = signInPost