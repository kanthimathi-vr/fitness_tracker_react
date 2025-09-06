// /components/WorkoutLogger.jsx
import React, { useState, useEffect } from "react";

const WorkoutLogger = () => {
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [exercises, setExercises] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("workoutData"));
    if (savedData) {
      setSteps(savedData.steps);
      setCalories(savedData.calories);
      setExercises(savedData.exercises);
    }
  }, []);

  // Save to localStorage on any update
  useEffect(() => {
    localStorage.setItem("workoutData", JSON.stringify({ steps, calories, exercises }));
  }, [steps, calories, exercises]);

  return (
    <div className="logger">
      <h2>Workout Logger</h2>
      <input type="number" value={steps} onChange={(e) => setSteps(+e.target.value)} placeholder="Steps" />
      <input type="number" value={calories} onChange={(e) => setCalories(+e.target.value)} placeholder="Calories" />
      <textarea value={exercises} onChange={(e) => setExercises(e.target.value)} placeholder="Describe exercises" />
    </div>
  );
};

export default WorkoutLogger;
