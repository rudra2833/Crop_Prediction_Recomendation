// import React from "react";
// import { useNavigate } from "react-router-dom";

// const HomePage = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="container text-center mt-5">

//       <h1 className="mb-4">AI-Powered Crop Platform</h1>

//       <button 
//         className="btn btn-success btn-lg m-3"
//         onClick={() => navigate("/recommendation")}
//       >
//         Crop Recommendation
//       </button>

//       <button 
//         className="btn btn-primary btn-lg m-3"
//         onClick={() => navigate("/prediction")}
//       >
//         Crop Prediction
//       </button>

//     </div>
//   );
// };

// export default HomePage;











import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="agri-bg">
      <div className="container d-flex flex-column align-items-center justify-content-center fade-in"
        style={{ minHeight: "100vh" }}>

        {/* Glass Heading Card */}
        <div className="glass-card text-center mb-4" style={{ maxWidth: "600px" }}>
          <h1 className="fw-bold text-white mb-3">🌾 AI-Powered Crop Platform</h1>
          <p className="text-light fs-5">
            Smart predictions for better farming decisions
          </p>
        </div>

        {/* Button Container */}
        <div className="d-flex gap-3">

          <button
            className="btn btn-primary btn-lg shadow-lg home-btn"
            onClick={() => navigate("/prediction")}
          >
            Crop Prediction
          </button>

          <button
            className="btn btn-success btn-lg shadow-lg home-btn"
            onClick={() => navigate("/recommendation")}
          >
            Crop Recommendation
          </button>

        </div>
      </div>
    </div>
  );
};

export default Home;