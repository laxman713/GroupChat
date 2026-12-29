import "../styles/signin.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import signInUser from "../services/signinService";

function Signin() {
  const navigate = useNavigate();
  function handleBtn() {
    navigate("/signup");
  }

  const [formData,setFormData] = useState({
    email: "",
    password: ""
  })


   async function handleForm(e) {
     e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await signInUser(formData);
      console.log(res.token);
      console.log(res.query)
            alert(`Welcome, ${res.query.name}!`);

      sessionStorage.setItem("token", res.token);
    } catch (err) {
      if (err.response?.status === 404) {
        alert("User does not exist");
      } else if (err.response?.status === 403) {
        alert("Incorrect password");
      } else if (err.response?.status === 400) {
        alert("Please provide valid details");
      } else {
        alert("Something went wrong. Please try again.");
      }
    }
     setFormData({
      email:"",
      password:""
     })
   }

   function handleChange(e){
    const {name,value} = e.target;
    setFormData({
      ...formData,
      [name]:value
    })
   }


  return (
    <>
      <div className="container-fluid px-3 py-3 d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 heading">
        <h1 className="mb-0 fs-4">ConnectWithClosedones</h1>
      </div>
      <div className="container p-5 email-cont">
        <form onSubmit={handleForm}>
          <div className="form-group">
            <label for="inputEmail1" className="p-3">
              Email address :{" "}
            </label>
            <input
              type="email"
              className="form-control ipField"
              id="inputEmail1"
              name="email"
              value={formData.email}
              placeholder="Enter email"
              onChange={handleChange}
            />
            <small id="emailhelp" className="form-text text-muted">
              We'll never share your email with anyone else.
            </small>
          </div>

          <div className="form-group">
            <label for="inputPass" className="p-3">
              Password :{" "}
            </label>
            <input
              type="password"
              className="form-control ipField"
              id="inputPass"
              name="password"
              value={formData.password}
              placeholder="Enter Password"
              onChange={handleChange}
            />
          </div>
          <button type="submit" class="btn btn-primary button mt-5 ">
            Submit
          </button>

          <button
            type="submit"
            class="btn btn-light button mt-3 "
            onClick={handleBtn}
          >
            Signup
          </button>
        </form>
      </div>
    </>
  );
}

export default Signin;
