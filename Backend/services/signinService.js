const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const user = require("../models/users");


const signInUser = async(email,password)=>{
    const query =await user.findOne({
        where:{
            email:email
        }
    })
    if(!query){
        const error = new Error('user not exist');
        error.statusCode = 404;
        throw error; 
    }
    const isMatch = await bcrypt.compare(password,query.password);
    if(!isMatch){
        const error = new Error("Password mismatch");
        error.statusCode = 403;
        throw error;
    }
    return query;
}

module.exports =  signInUser;
