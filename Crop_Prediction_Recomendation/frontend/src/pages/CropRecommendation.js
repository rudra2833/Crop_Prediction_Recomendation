// import React, { useState } from "react";
// import { Modal, Button } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";
// import axios from "axios";

// const CropRecommendation = () => {
//   const [formData, setFormData] = useState({
//     N: "",
//     P: "",
//     K: "",
//     temperature: "",
//     humidity: "",
//     rainfall: "",
//     soil_ph: "",
//   });

//   const [result, setResult] = useState(null);
//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await axios.post(
//       "http://localhost:5050/croprecommendation/predict",
//       formData
//     );

//     setResult(response.data);
//     setShow(true);
//   };

//   const fields = [
//     { label: "Nitrogen (N)", name: "nitrogen" },
//     { label: "Phosphorus (P)", name: "phosphors" },
//     { label: "Potassium (K)", name: "potassium" },
//     { label: "Temperature (°C)", name: "temperature" },
//     { label: "Humidity (%)", name: "humidity" },
//     { label: "Soil pH", name: "soil_ph" },
//     { label: "Rainfall (mm)", name: "rainfall" },
//   ];

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Crop Recommendation System</h2>

//       <div className="card p-4 shadow">
//         <form onSubmit={handleSubmit}>
//           {fields.map((field) => (
//             <div className="mb-3" key={field.name}>
//               <label className="form-label">{field.label}</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name={field.name}
//                 value={formData[field.name]}
//                 onChange={handleChange}
//                 placeholder={`Enter ${field.label}`}
//                 required
//               />
//             </div>
//           ))}

//           <button type="submit" className="btn btn-success w-100">
//             Get Recommendation
//           </button>
//         </form>
//       </div>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton className="bg-success text-white">
//           <Modal.Title>🌾 Crop Recommendation Result</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           {result && (
//             <>
//               <h5 className="text-success">
//                 <strong>Recommended Crop:</strong>
//               </h5>
//               <p className="fs-5">
//                 🌱 <strong>{result.top_crop.crop.toUpperCase()}</strong>
//               </p>
//               <p>
//                 <strong>Probability:</strong> {result.top_crop.percentage}%
//               </p>

//               <hr />

//               <h6 className="text-primary">🔄 Alternative Crops</h6>
//               <ul className="list-group">
//                 {result.alternatives.map((alt, index) => (
//                   <li
//                     key={index}
//                     className="list-group-item d-flex justify-content-between"
//                   >
//                     <span>{alt.crop.toUpperCase()}</span>
//                     <span>{alt.percentage}%</span>
//                   </li>
//                 ))}
//               </ul>
//             </>
//           )}
//         </Modal.Body>

//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default CropRecommendation;
























// final++++++++++++++++++++++++++++++++
import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

const CropRecommendation = () => {
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphors: "",
    potassium: "",
    temperature: "",
    humidity: "",
    rainfall: "",
    soil_ph: "",
  });

  const [result, setResult] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5050/croprecommendation/predict",
        formData
      );
      setResult(response.data);
    } catch (error) {
      alert("Error connecting to backend");
    }

    setLoading(false);
    setShow(true);
  };

  const fields = [
    { label: "Nitrogen (N)", name: "nitrogen", min: 0, max: 150 },
    { label: "Phosphorus (P)", name: "phosphors", min: 0, max: 150 },
    { label: "Potassium (K)", name: "potassium", min: 0, max: 210 },
    { label: "Temperature (°C)", name: "temperature", min: 0, max: 60 },
    { label: "Humidity (%)", name: "humidity", min: 0, max: 100 },
    { label: "Soil pH", name: "soil_ph", min: 3, max: 10 },
    { label: "Rainfall (mm)", name: "rainfall", min: 0, max: 500 },
  ];

  return (
    <div className="agri-bg">
      <div className="container mt-5 fade-in">
        <h2 className="text-center mb-4 fw-bold title-glow">
          🌾 Crop Recommendation System
        </h2>

        {/* Glassmorphism Card */}
        <div className="glass-card">

          {loading ? (
            <div className="text-center my-4">
              <div className="spinner-border text-light" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 text-light fs-5">Recommendation</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {fields.map((field) => (
                <div className="mb-3" key={field.name}>
                  <label className="form-label text-white">{field.label}</label>
                  <input
                    type="number"
                    className="form-control"
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={`Enter ${field.label} (${field.min}-${field.max})`}
                    min={field.min}
                    max={field.max}
                    step="0.01"
                    required
                  />
                </div>
              ))}

              <button type="submit" className="btn btn-success w-100">
                Get Recommendation
              </button>
            </form>
          )}

        </div>

        {/* Result Modal */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton className="bg-success text-white">
            <Modal.Title>🌾 Crop Recommendation Result</Modal.Title>
          </Modal.Header>

          {/* <Modal.Body>
            {result && (
              <>
                <p className="text-muted">
                  Based on your soil & weather data, this is the most suitable crop for cultivation.
                </p>

                <h5 className="text-success"><strong>Recommended Crop:</strong></h5>
                <p className="fs-5">
                  🌱 <strong>{result.top_crop.crop.toUpperCase()}</strong>
                </p>
                <p><strong>Probability:</strong> {result.top_crop.percentage}%</p>

                <hr />

                <h6 className="text-primary">Alternative Crops</h6>
                <ul className="list-group">
                  {result.alternatives.map((alt, index) => (
                    <li
                      key={index}
                      className="list-group-item d-flex justify-content-between"
                    >
                      <span>{alt.crop.toUpperCase()}</span>
                      <span>{alt.percentage}%</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Modal.Body> */}

          <Modal.Body>
            {result && (
              <>
                {/* LOW CONFIDENCE WARNING */}
                {result.message === "Low confidence" && (
                  <div className="alert alert-warning d-flex align-items-center" role="alert">
                    ⚠️<span className="ms-2">Prediction may be inaccurate due to low model confidence.</span>
                  </div>
                )}

                <p className="text-muted">
                  Based on your soil & weather data, this is the most suitable crop for cultivation.
                </p>

                <h5 className="text-success"><strong>Recommended Crop:</strong></h5>
                <p className="fs-5">
                  🌱 <strong>{result.top_crop.crop.toUpperCase()}</strong>
                </p>
                <p><strong>Probability:</strong> {result.top_crop.percentage}%</p>

                <hr />

                {/* Show alternatives only if available */}
                {result.alternatives && result.alternatives.length > 0 ? (
                  <>
                    <h6 className="text-primary">Alternative Crops</h6>
                    <ul className="list-group">
                      {result.alternatives.map((alt, index) => (
                        <li
                          key={index}
                          className="list-group-item d-flex justify-content-between"
                        >
                          <span>{alt.crop.toUpperCase()}</span>
                          <span>{alt.percentage}%</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  // If low confidence: show a small note
                  result.message === "Low confidence" && (
                    <p className="text-muted">No alternatives available due to low confidence.</p>
                  )
                )}
              </>
            )}
          </Modal.Body>


          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

      </div>
    </div>
  );
};

export default CropRecommendation;