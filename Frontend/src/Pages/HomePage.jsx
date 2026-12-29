import "../styles/Homepage.css";
import { useNavigate } from "react-router-dom";

function Homepage() {

  const navigate = useNavigate();

  function handleBtn(){
    navigate("/signin");
  }


  const features = [
    {
      icon: "👥",
      title: "Group Chats",
      description:
        "Bring everyone together in one place and connect with multiple people.",
      color: "primary",
    },
    {
      icon: "💬",
      title: "Real-time Messaging",
      description:
        "Exchange messages instantly and enjoy seamless conversations.",
      color: "success",
    },
    {
      icon: "📸",
      title: "Media Sharing",
      description:
        "Share images, videos and files effortlessly with your groups.",
      color: "warning",
    },
    {
      icon: "🔒",
      title: "Secure Conversations",
      description: "Keep your conversations private and protected.",
      color: "danger",
    },
  ];

  return (
    <>
      <div className="container-fluid px-3 py-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 heading">
        <h1 className="mb-0 fs-4">ConnectWithClosedones</h1>
      
        <div className="d-flex gap-2">
          <button className="btn Login" onClick={handleBtn}>
            Login
          </button>
          <button className="btn px-3 getStarted" onClick={handleBtn}>
            Get Started
          </button>
        </div>
      </div>
                 <div className="container mt-5 pt-4 pt-md-5">
        <div className="d-flex flex-column justify-content-center align-items-center text-center text-muted">
          <h1 className="d-flex flex-wrap justify-content-center gap-2">
            <span className="connect">Connect.</span>
            <span className="collab">Collaborate.</span>
            <span className="succeed">Succeed.</span>
          </h1>
        
          <p className="mt-3 px-2">
            Bring your people together in one place. Stay connected with
            friends, share moments with family and collaborate seamlessly with
            colleagues through real-time group conversations.
          </p>
                     
          <div className="d-flex flex-column flex-sm-row gap-3 mt-3">
            <button className="btn bg-primary text-white" onClick={handleBtn}>
              Start Your Journey
            </button>
          
            <button className="btn bg-light text-dark" onClick={handleBtn}>
              Sign In
            </button>
          </div>
        </div>
      </div>

      <div className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Everything You Need to Stay Connected</h2>
          <p className="text-muted mt-3">
            Discover features that make connecting and collaborating easier.
          </p>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {features.map((feature, index) => (
            <div className="col" key={index}>
              <div className="card h-100 border-0 shadow-sm rounded-4 p-3">
                <div
                  className={`bg-${feature.color}-subtle text-${feature.color} rounded-3 d-flex justify-content-center align-items-center`}
                  style={{ width: "55px", height: "55px", fontSize: "25px" }}
                >
                  {feature.icon}
                </div>

                <div className="card-body px-0">
                  <h5 className="card-title fw-semibold">{feature.title}</h5>

                  <p className="card-text text-muted">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Homepage;
