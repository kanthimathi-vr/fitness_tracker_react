// App.jsx
import React, { useContext } from "react";
import WorkoutLogger from "./components/WorkoutLogger";
import ReminderNotification from "./components/ReminderNotification";
import Layout from "./components/Layout";
import { PreferencesProvider, PreferencesContext } from "./context/PreferencesContext";

import './styles.css';  // or './path/to/styles.css' if it's in a subfolder

const ThemedApp = () => {
  const { theme, setTheme, units, setUnits } = useContext(PreferencesContext);

  return (
    <div className={`app ${theme}`}>
      <h1>Fitness Tracker</h1>

      <div className="preferences">
        <label>Theme:
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <label>Units:
          <select value={units} onChange={(e) => setUnits(e.target.value)}>
            <option value="metric">Metric (kg, km)</option>
            <option value="imperial">Imperial (lbs, miles)</option>
          </select>
        </label>
      </div>

      <Layout>
        <WorkoutLogger />
      </Layout>

      <ReminderNotification />
    </div>
  );
};

const App = () => (
  <PreferencesProvider>
    <ThemedApp />
  </PreferencesProvider>
);

export default App;
