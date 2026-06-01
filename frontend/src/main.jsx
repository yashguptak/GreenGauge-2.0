import React from "react";

import ReactDOM from "react-dom/client";

import "./index.css";

import { Toaster } from "react-hot-toast";

import AppRoutes from "./routes/AppRoutes";

import {

  PredictionProvider

} from "./context/PredictionContext";

ReactDOM.createRoot(

  document.getElementById("root")

).render(

  <React.StrictMode>

    <PredictionProvider>

      <Toaster position="top-right" />

      <AppRoutes />

    </PredictionProvider>

  </React.StrictMode>
);