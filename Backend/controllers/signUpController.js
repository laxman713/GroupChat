const createUser = require("../services/signUpService");

const createPost = async (req,res)=>{
    try{
        const {name,phone,email,password} = req.body;
        const user =await createUser(name,phone,email,password);
        res.status(201).json({
            message:"User created successfully",
            user
        })

    }catch(err){
     console.log(err);
     if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    return res.status(500).json({
        message: "Internal server error"
    });  
    }
}

module.exports = createPost;