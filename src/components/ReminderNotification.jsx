// /components/ReminderNotification.jsx
import React, { useEffect } from "react";

const ReminderNotification = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      alert("⏰ Time to log your activity!");
    }, 3600000); // 1 hour

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return null; // Invisible component
};

export default ReminderNotification;
