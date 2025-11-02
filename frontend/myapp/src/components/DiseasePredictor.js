import React, { useState } from "react";
import "./DiseasePredictor.css";

const symptomOptions = [
  "Fever",
  "Cough",
  "Fatigue",
  "Headache",
  "Sore Throat",
  "Runny Nose",
  "Shortness of Breath",
  "Chest Pain",
];

const predictDisease = (symptoms) => {
  if (
    symptoms.includes("Fever") &&
    symptoms.includes("Cough") &&
    symptoms.includes("Fatigue")
  ) {
    return "Possible condition: Flu or COVID-19";
  } else if (
    symptoms.includes("Headache") &&
    symptoms.includes("Sore Throat")
  ) {
    return "Possible condition: Common Cold or Sinus Infection";
  } else if (
    symptoms.includes("Shortness of Breath") &&
    symptoms.includes("Chest Pain")
  ) {
    return "Possible condition: Asthma or Heart Issue";
  } else {
    return "Insufficient symptoms to predict. Please select more.";
  }
};

const DiseasePredictor = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult] = useState("");

  const handleSymptomChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSelectedSymptoms([...selectedSymptoms, value]);
    } else {
      setSelectedSymptoms(
        selectedSymptoms.filter((symptom) => symptom !== value)
      );
    }
  };

  const handlePredict = () => {
    const prediction = predictDisease(selectedSymptoms);
    setResult(prediction);
  };

  return (
    <div className="disease-predictor">
      <h2>Disease Predictor</h2>
      <div className="symptom-options">
        {symptomOptions.map((symptom) => (
          <label key={symptom}>
            <input
              type="checkbox"
              value={symptom}
              onChange={handleSymptomChange}
            />
            {symptom}
          </label>
        ))}
      </div>
      <button className="predict-btn" onClick={handlePredict}>
        Predict Disease
      </button>
      {result && <div className="prediction-result">{result}</div>}
    </div>
  );
};

export default DiseasePredictor;
