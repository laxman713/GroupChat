import axios from 'axios';

async function signUpUser(formData){
 
    const response =await axios.post("/api/signup",formData);
   
    return response.data.user;


}

export default signUpUser;