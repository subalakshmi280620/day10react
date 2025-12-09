import React, { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Timer Started");

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup function → stops timer when component unmounts
    return () => {
      clearInterval(interval);
      console.log("Timer Stopped (Component Unmounted)");
    };
  }, []);

  return (
    <div>
      <h2>Timer: {seconds}s</h2>
    </div>
  );
}

export default Timer;
