// src/components/TrackerApp.js
import React from "react";
import HealthForm from "./HealthForm";
import Navbar from "./Navbar";
import TrackerList from "./TrackerList";
import { HealthProvider } from "../context/HealthContext";
import DiseasePredictor from "./DiseasePredictor";

const TrackerApp = () => {
  return (
    <HealthProvider>
      <div className="main-container">
        <Navbar />
        <HealthForm />
        <TrackerList />
        <DiseasePredictor/>
      </div>
    </HealthProvider>
  );
};

export default TrackerApp;
