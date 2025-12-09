import React, { useState } from "react";
import Timer from "./Time";

function ShowHideTimerProject() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Show / Hide Timer</h1>

      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? "Hide Timer" : "Show Timer"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {showTimer && <Timer />}
      </div>
    </div>
  );
}

export default ShowHideTimerProject;
