import React, { useState, useEffect } from "react";

function CounterTitleProject() {
    const [count, setCount] = useState(0);

    // Update page title whenever count changes
    useEffect(() => {
        document.title = `Counter: ${count}`;
    }, [count]);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Counter with Title Update</h1>

            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>

            <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
                Decrease
            </button>

            <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
                Reset
            </button>
        </div>
    );
}

export default CounterTitleProject;
