// src/components/HealthForm.js
import React, { useState, useContext } from "react";
import { HealthContext } from "../context/HealthContext";

const HealthForm = () => {
  const { addTrack } = useContext(HealthContext);

  const [formData, setFormData] = useState({
    date: "",
    calories: "",
    steps: "",
    weight: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.date ||
      !formData.calories ||
      !formData.steps ||
      !formData.weight
    ) {
      alert("Please fill in all fields");
      return;
    }

    addTrack(formData);
    setFormData({ date: "", calories: "", steps: "", weight: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="health-form">
      <h3>Add Health Data</h3>
      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />
      <input
        type="number"
        name="calories"
        placeholder="Calories"
        value={formData.calories}
        onChange={handleChange}
      />
      <input
        type="number"
        name="steps"
        placeholder="Steps"
        value={formData.steps}
        onChange={handleChange}
      />
      <input
        type="number"
        name="weight"
        placeholder="Weight (kg)"
        value={formData.weight}
        onChange={handleChange}
      />
      <button type="submit">Add Track</button>
    </form>
  );
};

export default HealthForm;
