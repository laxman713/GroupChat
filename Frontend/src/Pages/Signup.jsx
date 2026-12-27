import "../styles/signin.css";
import { useNavigate } from "react-router-dom";
function Signup() {
    const navigate = useNavigate();
      function handleBtn() {
        navigate("/signin");
      }
  return (
    <>
      <div className="container-fluid px-3 py-3 d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 heading">
        <h1 className="mb-0 fs-4">ConnectWithClosedones</h1>
      </div>
      <div className="container p-5 email-cont">
        <form>
          <div className="form-group">
            <label for="inputName" className="p-3">
              Full Name :{" "}
            </label>
            <input
              type="text"
              className="form-control ipField"
              id="inputName"
              placeholder="Enter Your Full Name"
            />
          </div>

          <div className="form-group">
            <label for="inputTel" className="p-3">
              Phone Number:{" "}
            </label>
            <input
              type="tel"
              className="form-control ipField"
              id="inputTel"
              placeholder="Enter Your Mobile Number"
            />
          </div>

          <div className="form-group">
            <label for="inputEmail1" className="p-3">
              Email address :{" "}
            </label>
            <input
              type="email"
              className="form-control ipField"
              id="inputEmail1"
              placeholder="Enter email"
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
              placeholder="Enter Password"
            />
          </div>
          <button type="submit" class="btn btn-primary button mt-5 ">
            Submit
          </button>

          <button type="submit" class="btn btn-light button mt-3 " onClick={handleBtn}>
            Signin
          </button>
        </form>
      </div>
    </>
  );
}

export default Signup;
