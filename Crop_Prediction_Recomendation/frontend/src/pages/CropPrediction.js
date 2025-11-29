// import React, { useState } from "react";
// import { Modal, Button } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// const CropPrediction = () => {
//   const [formData, setFormData] = useState({
//     crop: "",
//     area: "",
//     rainfall: "",
//     temperature: "",
//     humidity: "",
//     nitrogen: "",
//     phosphorus: "",
//     potassium: "",
//     soil_ph: "",
//   });

//   const [result, setResult] = useState(null);
//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const sampleResponse = {
//       predicted_yield: 3250,
//       yield_unit: "kg/ha",
//       confidence: 92.4,
//       message: "Expected yield based on soil and weather conditions.",
//     };

//     setResult(sampleResponse);
//     setShow(true);
//   };

//   return (
//     <div className="agri-bg">
//     <div className="container mt-5">

//       <h2 className="text-center mb-4">Crop Yield Prediction System</h2>

//       {/* Form Card */}
//       <div className="card p-4 shadow">

//         <form onSubmit={handleSubmit}>

//           {/* Crop Name */}
//           <div className="mb-3">
//             <label className="form-label">Crop Name</label>
//             <select
//               className="form-select"
//               name="crop"
//               value={formData.crop}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select crop</option>
//               <option value="rice">Rice</option>
//               <option value="wheat">Wheat</option>
//               <option value="maize">Maize</option>
//               <option value="cotton">Cotton</option>
//               <option value="sugarcane">Sugarcane</option>
//             </select>
//           </div>

//           {/* Area */}
//           <div className="mb-3">
//             <label className="form-label">Cultivated Area (in hectares)</label>
//             <input
//               type="number"
//               className="form-control"
//               name="area"
//               value={formData.area}
//               onChange={handleChange}
//               placeholder="Example: 2.5"
//               required
//             />
//           </div>

//           {/* Rainfall */}
//           <div className="mb-3">
//             <label className="form-label">Rainfall (mm)</label>
//             <input
//               type="number"
//               className="form-control"
//               name="rainfall"
//               value={formData.rainfall}
//               onChange={handleChange}
//               placeholder="Example: 250"
//               required
//             />
//           </div>

//           {/* Temperature */}
//           <div className="mb-3">
//             <label className="form-label">Temperature (°C)</label>
//             <input
//               type="number"
//               className="form-control"
//               name="temperature"
//               value={formData.temperature}
//               onChange={handleChange}
//               placeholder="Example: 29"
//               required
//             />
//           </div>

//           {/* Humidity */}
//           <div className="mb-3">
//             <label className="form-label">Humidity (%)</label>
//             <input
//               type="number"
//               className="form-control"
//               name="humidity"
//               value={formData.humidity}
//               onChange={handleChange}
//               placeholder="Example: 65"
//               required
//             />
//           </div>

//           {/* Soil Nutrients */}
//           <div className="row">
//             <div className="col-md-4 mb-3">
//               <label className="form-label">Nitrogen (N)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="nitrogen"
//                 value={formData.nitrogen}
//                 onChange={handleChange}
//                 placeholder="Example: 40"
//                 required
//               />
//             </div>

//             <div className="col-md-4 mb-3">
//               <label className="form-label">Phosphorus (P)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="phosphorus"
//                 value={formData.phosphorus}
//                 onChange={handleChange}
//                 placeholder="Example: 25"
//                 required
//               />
//             </div>

//             <div className="col-md-4 mb-3">
//               <label className="form-label">Potassium (K)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="potassium"
//                 value={formData.potassium}
//                 onChange={handleChange}
//                 placeholder="Example: 30"
//                 required
//               />
//             </div>
//           </div>

//           {/* Soil pH */}
//           <div className="mb-3">
//             <label className="form-label">Soil pH</label>
//             <input
//               type="number"
//               step="0.1"
//               className="form-control"
//               name="soil_ph"
//               value={formData.soil_ph}
//               onChange={handleChange}
//               placeholder="Example: 6.5"
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-success w-100">
//             Predict Yield
//           </button>

//         </form>
//       </div>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton className="bg-primary text-white">
//           <Modal.Title>📊 Yield Prediction Result</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           {result && (
//             <>
//               <h5><strong>Predicted Yield:</strong></h5>
//               <p className="fs-4 text-success">
//                 {result.predicted_yield} {result.yield_unit}
//               </p>

//               <p><strong>Confidence:</strong> {result.confidence}%</p>

//               <hr />

//               <p className="text-muted">
//                 {result.message}
//               </p>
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
//     </div>
//   );
// };

// export default CropPrediction;











































// // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// import React, { useState, useEffect } from "react";
// import { Modal, Button } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// // ===============================
// // FIXED VALUES FROM TRAINING DATA
// // ===============================

// // STATES
// const STATES = [
//   "Andaman and Nicobar Islands",
//   "Andhra Pradesh",
//   "Arunachal Pradesh",
//   "Assam",
//   "Bihar",
//   "Chandigarh",
//   "Chhattisgarh"
// ];

// // SEASONS
// const SEASONS = [
//   "Autumn     ",
//   "Kharif     ",
//   "Rabi       ",
//   "Summer     ",
//   "Whole Year ",
//   "Winter     "
// ];

// // CROPS (80 unique crop names)
// const CROPS = [
//   "Arecanut", "Arhar/Tur", "Ash Gourd", "Bajra", "Banana", "Barley", "Beans",
//   "Bhindi", "Black pepper", "Blackgram", "Bottle Gourd", "Brinjal", "Cabbage",
//   "Cardamom", "Carrot", "Castor seed", "Cauliflower", "Chillies", "Cocoa",
//   "Coconut", "Coffee", "Colocasia", "Cotton", "Cowpea", "Drum Stick",
//   "Dry chillies", "Dry ginger", "Garlic", "Ginger", "Gram", "Grapes",
//   "Groundnut", "Guar seed", "Horse Gram", "Jowar", "Jute", "Khesari", "Korra",
//   "Lemon", "Linseed", "Maize", "Masoor", "Mesta", "Moong", "Moth", "Niger seed",
//   "Onion", "Orange", "Papaya", "Peas", "Plantain", "Potato", "Ragi", "Rajmash",
//   "Rapeseed & Mustard", "Redgram", "Rice", "Rubber", "Safflower", "Samai",
//   "Sesamum", "Soyabean", "Sunflower", "Sweet potato", "Tapioca", "Tea",
//   "Tobacco", "Tomato", "Turmeric", "Urad", "Varagu", "Wheat", "Yam"
// ];

// // DISTRICTS (112)
// const DISTRICTS = [
//   "ANANTAPUR","ANJAW","ARARIA","ARWAL","AURANGABAD","BAKSA","BALOD",
//   "BALODA BAZAR","BALRAMPUR","BANKA","BARGARH","BARPETA","BASTAR",
//   "BHAGALPUR","BHOJPUR","BIJAPUR","BILASPUR","BONGAIGAON","BUDAUN",
//   "BUXAR","CHAMPHAI","CHATRA","CHIRANG","CUTTACK","DARRANG","DASIA",
//   "DEOGARH","DHANBAD","DHAR","DHENKANAL","DIBANG VALLEY","DHEMAJI",
//   "DHEKIAJULI","DIBRUGARH","DIMA HASAO","DUMKA","EAST GODAVARI",
//   "EAST JAINTIA HILLS","EAST KHASI HILLS","GADARWARA","GAJAPATI",
//   "GANDERBAL","GANJAM","GAYA","GOLAGHAT","GOALPARA","GODDA",
//   "GUMLA","GUNTUR","HAJIPUR","HAMIRPUR","HOOGHLY","HOWRAH","IMPHAL",
//   "JABALPUR","JAINTIA","JAMTARA","JANJGIR","JASHPUR","JEHANABAD",
//   "JORHAT","KABIRDHAM","KAMRUP","KANDHAMAL","KANKER","KARBI ANGLONG",
//   "KARIMGANJ","KATHUA","KHAGARIA","KHAMMAM","KHORDHA","KHOWAI",
//   "KISHANGANJ","KOHIMA","KOKRAJHAR","KORAPUT","KOREA","LAKHIMPUR",
//   "LATUR","LOHIT","MADHEPURA","MADHUBANI","MALKANGIRI","MAMIT",
//   "MANDLA","MANDI","MAYURBHANJ","MON","MORIGAON","MUZAFFARPUR",
//   "NALBARI","NANDED","NAYAGARH","NONEY","NORTH TRIPURA",
//   "PALWAL","PANCHKULA","PATNA","PURI","RAJGARH","RAJNANDGAON",
//   "RAMGARH","RANCHI","RATNAGIRI","ROHTAS","SABAR KANTHA","SAHARSA",
//   "SAMASTIPUR","SAMBALPUR","SERAJ","SERAIKELA","SIMDEGA","SIRMAUR",
//   "SITAMARHI","SIWAN","SONEPUR","SOUTH GARO HILLS","TAMLUK",
//   "TINSUKIA","UDALGURI","UDHAM SINGH NAGAR","UPPER SIANG"
// ];


// // ===============================
// // COMPONENT
// // ===============================

// const YieldPrediction = () => {
//   const [formData, setFormData] = useState({
//     State_Name: "",
//     District_Name: "",
//     Season: "",
//     Crop: "",
//     Temperature: "",
//     Humidity: "",
//     Soil_Moisture: "",
//   });

//   const [filteredDistricts, setFilteredDistricts] = useState(DISTRICTS);
//   const [result, setResult] = useState(null);
//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);

//   // Auto-filter districts based on state
//   useEffect(() => {
//     if (formData.State_Name) {
//       setFilteredDistricts(
//         DISTRICTS.filter((d) =>
//           d.toLowerCase().startsWith(formData.State_Name.slice(0, 2).toLowerCase())
//         )
//       );
//     }
//   }, [formData.State_Name]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const sampleResponse = {
//       predicted_yield: 1.82,
//       unit: "tonnes_per_hectare",
//     };

//     setResult(sampleResponse);
//     setShow(true);
//   };

//   return (
//     <div className="agri-bg">
//       <div className="container mt-5">

//         <h2 className="text-center mb-4">Crop Yield Prediction System</h2>

//         <div className="card p-4 shadow">
//           <form onSubmit={handleSubmit}>

//             {/* State */}
//             <div className="mb-3">
//               <label className="form-label">State</label>
//               <select
//                 className="form-select"
//                 name="State_Name"
//                 value={formData.State_Name}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select State</option>
//                 {STATES.map((s) => (
//                   <option key={s} value={s}>{s}</option>
//                 ))}
//               </select>
//             </div>

//             {/* District */}
//             <div className="mb-3">
//               <label className="form-label">District</label>
//               <select
//                 className="form-select"
//                 name="District_Name"
//                 value={formData.District_Name}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select District</option>
//                 {filteredDistricts.map((d) => (
//                   <option key={d} value={d}>{d}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Season */}
//             <div className="mb-3">
//               <label className="form-label">Season</label>
//               <select
//                 className="form-select"
//                 name="Season"
//                 value={formData.Season}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select Season</option>
//                 {SEASONS.map((s) => (
//                   <option key={s} value={s}>{s}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Crop */}
//             <div className="mb-3">
//               <label className="form-label">Crop</label>
//               <select
//                 className="form-select"
//                 name="Crop"
//                 value={formData.Crop}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select Crop</option>
//                 {CROPS.map((c) => (
//                   <option key={c} value={c}>{c}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Temperature */}
//             <div className="mb-3">
//               <label className="form-label">Temperature (°C)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Temperature"
//                 value={formData.Temperature}
//                 onChange={handleChange}
//                 placeholder="Example: 29"
//                 required
//               />
//             </div>

//             {/* Humidity */}
//             <div className="mb-3">
//               <label className="form-label">Humidity (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Humidity"
//                 value={formData.Humidity}
//                 onChange={handleChange}
//                 placeholder="Example: 65"
//                 required
//               />
//             </div>

//             {/* Soil Moisture */}
//             <div className="mb-3">
//               <label className="form-label">Soil Moisture (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Soil_Moisture"
//                 value={formData.Soil_Moisture}
//                 onChange={handleChange}
//                 placeholder="Example: 22"
//                 required
//               />
//             </div>

//             <button type="submit" className="btn btn-success w-100">
//               Predict Yield
//             </button>
//           </form>
//         </div>

//         {/* Modal */}
//         <Modal show={show} onHide={handleClose} centered>
//           <Modal.Header closeButton className="bg-success text-white">
//             <Modal.Title>📊 Yield Prediction</Modal.Title>
//           </Modal.Header>

//           <Modal.Body>
//             {result && (
//               <>
//                 <h5><strong>Predicted Yield:</strong></h5>
//                 <p className="fs-4 text-success">
//                   {result.predicted_yield} {result.unit}
//                 </p>
//               </>
//             )}
//           </Modal.Body>

//           <Modal.Footer>
//             <Button variant="secondary" onClick={handleClose}>
//               Close
//             </Button>
//           </Modal.Footer>
//         </Modal>

//       </div>
//     </div>
//   );
// };

// export default YieldPrediction;























































































































// // NEW++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Modal, Button } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// // ===============================
// // FIXED VALUES FROM DATASET
// // ===============================

// const STATES = [
//   "Andaman and Nicobar Islands",
//   "Andhra Pradesh",
//   "Arunachal Pradesh",
//   "Assam",
//   "Bihar",
//   "Chandigarh",
//   "Chhattisgarh"
// ];

// const SEASONS = [
//   "Autumn",
//   "Kharif",
//   "Rabi",
//   "Summer",
//   "Whole Year",
//   "Winter"
// ];


// const CROPS = [
//   "Arecanut", "Arhar/Tur", "Ash Gourd", "Bajra", "Banana", "Barley", "Beans",
//   "Bhindi", "Black pepper", "Blackgram", "Bottle Gourd", "Brinjal", "Cabbage",
//   "Cardamom", "Carrot", "Castor seed", "Cauliflower", "Chillies", "Cocoa",
//   "Coconut", "Coffee", "Colocasia", "Cotton", "Cowpea", "Drum Stick",
//   "Dry chillies", "Dry ginger", "Garlic", "Ginger", "Gram", "Grapes", "Groundnut",
//   "Guar seed", "Horse Gram", "Jowar", "Jute", "Khesari", "Korra", "Lemon", "Linseed",
//   "Maize", "Masoor", "Mesta", "Moong", "Moth", "Niger seed", "Onion", "Orange",
//   "Papaya", "Peas", "Plantain", "Potato", "Ragi", "Rajmash",
//   "Rapeseed & Mustard", "Redgram", "Rice", "Rubber", "Safflower",
//   "Samai", "Sesamum", "Soyabean", "Sunflower", "Sweet potato",
//   "Tapioca", "Tea", "Tobacco", "Tomato", "Turmeric", "Urad",
//   "Varagu", "Wheat", "Yam"
// ];

// const DISTRICTS = [
//   "ANANTAPUR", "ANJAW", "ARARIA", "ARWAL", "AURANGABAD", "BAKSA", "BALOD", "BALODA BAZAR",
//   "BALRAMPUR", "BANKA", "BARGARH", "BARPETA", "BASTAR", "BHAGALPUR", "BHOJPUR", "BIJAPUR",
//   "BILASPUR", "BONGAIGAON", "BUDAUN", "BUXAR", "CHAMPHAI", "CHATRA", "CHIRANG", "CUTTACK",
//   "DARRANG", "DASIA", "DEOGARH", "DHANBAD", "DHAR", "DHENKANAL", "DIBANG VALLEY",
//   "DHEMAJI", "DHEKIAJULI", "DIBRUGARH", "DIMA HASAO", "DUMKA", "EAST GODAVARI",
//   "EAST JAINTIA HILLS", "EAST KHASI HILLS", "GADARWARA", "GAJAPATI", "GANDERBAL",
//   "GANJAM", "GAYA", "GOLAGHAT", "GOALPARA", "GODDA", "GUMLA", "GUNTUR", "HAJIPUR",
//   "HAMIRPUR", "HOOGHLY", "HOWRAH", "IMPHAL", "JABALPUR", "JAINTIA", "JAMTARA", "JANJGIR",
//   "JASHPUR", "JEHANABAD", "JORHAT", "KABIRDHAM", "KAMRUP", "KANDHAMAL", "KANKER",
//   "KARBI ANGLONG", "KARIMGANJ", "KATHUA", "KHAGARIA", "KHAMMAM", "KHORDHA", "KHOWAI",
//   "KISHANGANJ", "KOHIMA", "KOKRAJHAR", "KORAPUT", "KOREA", "LAKHIMPUR", "LATUR", "LOHIT",
//   "MADHEPURA", "MADHUBANI", "MALKANGIRI", "MAMIT", "MANDLA", "MANDI", "MAYURBHANJ",
//   "MON", "MORIGAON", "MUZAFFARPUR", "NALBARI", "NANDED", "NAYAGARH", "NONEY",
//   "NORTH TRIPURA", "PALWAL", "PANCHKULA", "PATNA", "PURI", "RAJGARH", "RAJNANDGAON",
//   "RAMGARH", "RANCHI", "RATNAGIRI", "ROHTAS", "SABAR KANTHA", "SAHARSA", "SAMASTIPUR",
//   "SAMBALPUR", "SERAJ", "SERAIKELA", "SIMDEGA", "SIRMAUR", "SITAMARHI", "SIWAN",
//   "SONEPUR", "SOUTH GARO HILLS", "TAMLUK", "TINSUKIA", "UDALGURI",
//   "UDHAM SINGH NAGAR", "UPPER SIANG"
// ];


// const YieldPrediction = () => {
//   const [formData, setFormData] = useState({
//     State_Name: "",
//     District_Name: "",
//     Season: "",
//     Crop: "",
//     Temperature: "",
//     Humidity: "",
//     Soil_Moisture: "",
//   });

//   const [result, setResult] = useState(null);
//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       ...formData,
//       Temperature: parseFloat(formData.Temperature),
//       Humidity: parseFloat(formData.Humidity),
//       Soil_Moisture: parseFloat(formData.Soil_Moisture),
//     };


//     try {
//       const response = await axios.post(
//         "http://localhost:5050/crop-yeild/predict-yield",
//         payload
//       );

//       setResult(response.data);
//       setShow(true);
//     } catch (error) {
//       console.error("Prediction API Error:", error);
//       alert("Error predicting yield.");
//     }
//   };

//   return (
//     <div className="agri-bg">
//       <div className="container mt-5">
//         <h2 className="text-center mb-4">Crop Yield Prediction System</h2>

//         <div className="card p-4 shadow">
//           <form onSubmit={handleSubmit}>

//             {/* State */}
//             <div className="mb-3">
//               <label className="form-label">State</label>
//               <select
//                 className="form-select"
//                 name="State_Name"
//                 value={formData.State_Name}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select State</option>
//                 {STATES.map((s) => (
//                   <option key={s} value={s}>{s}</option>
//                 ))}
//               </select>
//             </div>

//             {/* District */}
//             <div className="mb-3">
//               <label className="form-label">District</label>
//               <select
//                 className="form-select"
//                 name="District_Name"
//                 value={formData.District_Name}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select District</option>
//                 {DISTRICTS.map((d) => (
//                   <option key={d} value={d}>{d}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Season */}
//             <div className="mb-3">
//               <label className="form-label">Season</label>
//               <select
//                 className="form-select"
//                 name="Season"
//                 value={formData.Season}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select Season</option>
//                 {SEASONS.map((s) => (
//                   <option key={s} value={s}>{s}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Crop */}
//             <div className="mb-3">
//               <label className="form-label">Crop</label>
//               <select
//                 className="form-select"
//                 name="Crop"
//                 value={formData.Crop}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select Crop</option>
//                 {CROPS.map((c) => (
//                   <option key={c} value={c}>{c}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Temperature */}
//             <div className="mb-3">
//               <label className="form-label">Temperature (°C)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Temperature"
//                 value={formData.Temperature}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* Humidity */}
//             <div className="mb-3">
//               <label className="form-label">Humidity (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Humidity"
//                 value={formData.Humidity}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* Soil Moisture */}
//             <div className="mb-3">
//               <label className="form-label">Soil Moisture (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name="Soil_Moisture"
//                 value={formData.Soil_Moisture}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <button type="submit" className="btn btn-success w-100">
//               Predict Yield
//             </button>
//           </form>
//         </div>

//         {/* RESULT MODAL */}
//         <Modal show={show} onHide={handleClose} centered>
//           <Modal.Header
//             closeButton
//             className="bg-success text-white"
//           >
//             <Modal.Title>📊 Yield Prediction Result</Modal.Title>
//           </Modal.Header>

//           <Modal.Body>
//             {result && (
//               <>
//                 <h5>Predicted Yield:</h5>
//                 <p className="fs-4 text-success">
//                   {result.predicted_yield} {result.unit}
//                 </p>
//               </>
//             )}
//           </Modal.Body>

//           <Modal.Footer>
//             <Button variant="secondary" onClick={handleClose}>
//               Close
//             </Button>
//           </Modal.Footer>
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default YieldPrediction;


























// final+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";


const STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh"
];

const SEASONS = [
  "Autumn",
  "Kharif",
  "Rabi",
  "Summer",
  "Whole Year",
  "Winter"
];


const CROPS = [
  "Arecanut", "Arhar/Tur", "Ash Gourd", "Bajra", "Banana", "Barley", "Beans",
  "Bhindi", "Black pepper", "Blackgram", "Bottle Gourd", "Brinjal", "Cabbage",
  "Cardamom", "Carrot", "Castor seed", "Cauliflower", "Chillies", "Cocoa",
  "Coconut", "Coffee", "Colocasia", "Cotton", "Cowpea", "Drum Stick",
  "Dry chillies", "Dry ginger", "Garlic", "Ginger", "Gram", "Grapes", "Groundnut",
  "Guar seed", "Horse Gram", "Jowar", "Jute", "Khesari", "Korra", "Lemon", "Linseed",
  "Maize", "Masoor", "Mesta", "Moong", "Moth", "Niger seed", "Onion", "Orange",
  "Papaya", "Peas", "Plantain", "Potato", "Ragi", "Rajmash",
  "Rapeseed & Mustard", "Redgram", "Rice", "Rubber", "Safflower",
  "Samai", "Sesamum", "Soyabean", "Sunflower", "Sweet potato",
  "Tapioca", "Tea", "Tobacco", "Tomato", "Turmeric", "Urad",
  "Varagu", "Wheat", "Yam"
];

const DISTRICTS = [
  "ANANTAPUR", "ANJAW", "ARARIA", "ARWAL", "AURANGABAD", "BAKSA", "BALOD", "BALODA BAZAR",
  "BALRAMPUR", "BANKA", "BARGARH", "BARPETA", "BASTAR", "BHAGALPUR", "BHOJPUR", "BIJAPUR",
  "BILASPUR", "BONGAIGAON", "BUDAUN", "BUXAR", "CHAMPHAI", "CHATRA", "CHIRANG", "CUTTACK",
  "DARRANG", "DASIA", "DEOGARH", "DHANBAD", "DHAR", "DHENKANAL", "DIBANG VALLEY",
  "DHEMAJI", "DHEKIAJULI", "DIBRUGARH", "DIMA HASAO", "DUMKA", "EAST GODAVARI",
  "EAST JAINTIA HILLS", "EAST KHASI HILLS", "GADARWARA", "GAJAPATI", "GANDERBAL",
  "GANJAM", "GAYA", "GOLAGHAT", "GOALPARA", "GODDA", "GUMLA", "GUNTUR", "HAJIPUR",
  "HAMIRPUR", "HOOGHLY", "HOWRAH", "IMPHAL", "JABALPUR", "JAINTIA", "JAMTARA", "JANJGIR",
  "JASHPUR", "JEHANABAD", "JORHAT", "KABIRDHAM", "KAMRUP", "KANDHAMAL", "KANKER",
  "KARBI ANGLONG", "KARIMGANJ", "KATHUA", "KHAGARIA", "KHAMMAM", "KHORDHA", "KHOWAI",
  "KISHANGANJ", "KOHIMA", "KOKRAJHAR", "KORAPUT", "KOREA", "LAKHIMPUR", "LATUR", "LOHIT",
  "MADHEPURA", "MADHUBANI", "MALKANGIRI", "MAMIT", "MANDLA", "MANDI", "MAYURBHANJ",
  "MON", "MORIGAON", "MUZAFFARPUR", "NALBARI", "NANDED", "NAYAGARH", "NONEY",
  "NORTH TRIPURA", "PALWAL", "PANCHKULA", "PATNA", "PURI", "RAJGARH", "RAJNANDGAON",
  "RAMGARH", "RANCHI", "RATNAGIRI", "ROHTAS", "SABAR KANTHA", "SAHARSA", "SAMASTIPUR",
  "SAMBALPUR", "SERAJ", "SERAIKELA", "SIMDEGA", "SIRMAUR", "SITAMARHI", "SIWAN",
  "SONEPUR", "SOUTH GARO HILLS", "TAMLUK", "TINSUKIA", "UDALGURI",
  "UDHAM SINGH NAGAR", "UPPER SIANG"
];


const YieldPrediction = () => {
  const [formData, setFormData] = useState({
    State_Name: "",
    District_Name: "",
    Season: "",
    Crop: "",
    Temperature: "",
    Humidity: "",
    Soil_Moisture: "",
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

    const payload = {
      ...formData,
      Temperature: parseFloat(formData.Temperature),
      Humidity: parseFloat(formData.Humidity),
      Soil_Moisture: parseFloat(formData.Soil_Moisture),
    };


    try {
      const response = await axios.post(
        "http://localhost:5050/crop-yeild/predict-yield",
        payload
      );

      setResult(response.data);
      setShow(true);
    } catch (error) {
      console.error("Prediction API Error:", error);
      alert("Error predicting yield.");
    }
  };

  return (
    <div className="agri-bg">
      <div className="container mt-5 fade-in">

        <h2 className="text-center mb-4 fw-bold title-glow">
          🌾 Crop Yield Prediction System
        </h2>

        {/* Glass Card */}
        <div className="glass-card">

          {loading ? (
            <div className="text-center my-4">
              <div className="spinner-border text-light" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 text-light fs-5">Predicting Yield…</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* State */}
              <div className="mb-3">
                <label className="form-label text-white">State</label>
                <select
                  className="form-select"
                  name="State_Name"
                  value={formData.State_Name}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select State</option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div className="mb-3">
                <label className="form-label text-white">District</label>
                <select
                  className="form-select"
                  name="District_Name"
                  value={formData.District_Name}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select District</option>
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Season */}
              <div className="mb-3">
                <label className="form-label text-white">Season</label>
                <select
                  className="form-select"
                  name="Season"
                  value={formData.Season}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Season</option>
                  {SEASONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Crop */}
              <div className="mb-3">
                <label className="form-label text-white">Crop</label>
                <select
                  className="form-select"
                  name="Crop"
                  value={formData.Crop}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Crop</option>
                  {CROPS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Temperature */}
              <div className="mb-3">
                <label className="form-label text-white">Temperature (°C)</label>
                <input
                  type="number"
                  className="form-control"
                  name="Temperature"
                  value={formData.Temperature}
                  onChange={handleChange}
                  placeholder={`Enter Temperature (${0}-${60})`}
                  min={0}
                  max={60}
                  step="0.01"
                  required
                />
              </div>

              {/* Humidity */}
              <div className="mb-3">
                <label className="form-label text-white">Humidity (%)</label>
                <input
                  type="number"
                  className="form-control"
                  name="Humidity"
                  value={formData.Humidity}
                  onChange={handleChange}
                  placeholder={`Enter Humidity (${0}-${100})`}
                  min={0}
                  max={100}
                  step="0.01"
                  required
                />
              </div>

              {/* Soil Moisture */}
              <div className="mb-3">
                <label className="form-label text-white">Soil Moisture (%)</label>
                <input
                  type="number"
                  className="form-control"
                  name="Soil_Moisture"
                  value={formData.Soil_Moisture}
                  placeholder={`Enter Soil Moisture (%)`}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>

              <button type="submit" className="btn btn-success w-100">
                Predict Yield
              </button>
            </form>
          )}

        </div>

        {/* Modal */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton className="bg-success text-white">
            <Modal.Title> Yields Prediction Result</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {result && (
              <>
                <p className="text-muted">
                  Based on your crop, region, and weather inputs, the model predicts:
                </p>

                <h5 className="text-success fw-bold">Predicted Yield:</h5>
                <p className="fs-4 text-success">
                  {result.predicted_yield} {result.unit}
                </p>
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

export default YieldPrediction;
