import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

/**
 * Uygulamanın giriş noktası.
 * React uygulamasını DOM'a bağlar.
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
