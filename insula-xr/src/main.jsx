import React from "react";
import ReactDOM from "react-dom/client";
// import App from './App.jsx' // <--- Comment out the VR App
import ComingSoon from "./ComingSoon.jsx"; // <--- Import the Landing Page
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ComingSoon />
  </React.StrictMode>
);
