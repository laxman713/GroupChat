const User = require("../models/users");
const bcrypt = require("bcrypt");

const createUser = async(name,phone,email,password)=>{
    const hashedPass =await bcrypt.hash(password,10);
   const insert =await User.create({
    name:name,
    phone:phone,
    email:email,
    password: hashedPass
   })
   return insert;
}

module.exports = createUser;