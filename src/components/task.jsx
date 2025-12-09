import React, { useState, useEffect } from "react";

function BasicUseEffect() {
  useEffect(() => {
    console.log("Component Mounted");
  }, []); 
  // Empty dependency array → runs only once when component mounts

  return (
    <div>
      <h1>Basic useEffect Example</h1>
    </div>
  );
}

function EmptyDependencyEffect() {
  useEffect(() => {
    console.log("This message logs only once when the component mounts");
  }, []); 
  // Empty array → runs ONLY on the first render (componentDidMount)

  return (
    <div>
      <h1>useEffect with Empty Dependency Array</h1>
    </div>
  );
}

function DependencyEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter changed:", count);
  }, [count]); 
  // Runs every time the value of "count" updates

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

function MultipleEffects() {
  const [name, setName] = useState("suba");
  const [age, setAge] = useState(20);

  // useEffect for name changes
  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  // useEffect for age changes
  useEffect(() => {
    console.log("Age changed:", age);
  }, [age]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Multiple useEffect Hooks</h1>

      <div>
        <h2>Name: {name}</h2>
        <button onClick={() => setName("raj")}>
          Change Name
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Age: {age}</h2>
        <button onClick={() => setAge(age + 1)}>
          Increase Age
        </button>
      </div>
    </div>
  );
}

function CleanupEffect() {

  useEffect(() => {
    console.log("Component Mounted");

    // Cleanup function
    return () => {
      console.log("Component Unmounted");
    };
  }, []); 
  // Runs on mount, cleanup runs on unmount

  return (
    <div>
      <h1>Cleanup Function Example</h1>
    </div>
  );
}

function FetchDataSimulation() {

  useEffect(() => {
    console.log("Fetching Data...");
  }, []); 
  // Runs only once when component mounts

  return (
    <div>
      <h1>API Data Fetching Simulation</h1>
    </div>
  );
}

function DynamicTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Counter: ${count}`;
  }, [count]); 
  // Runs every time "count" changes and updates the page title

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

function InputLogging() {
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Input value:", text);
  }, [text]); 
  // Runs every time the input value changes

  return (
    <div>
      <h1>Form Input Logging</h1>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
)};

function EvenCounterEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count % 2 === 0) {
      console.log("Counter is Even:", count);
    }
  }, [count]); 
  // Runs every time count changes → logs only for even values

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

function FetchUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched Users:", data);
        setUsers(data);
      })
      .catch((error) => console.log("Error fetching data:", error));
  }, []); 
  // Runs once when component mounts

  return (
    <div>
      <h1>Users List</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DelayedFetch() {
  const [data, setData] = useState(null);

  useEffect(() => {
    console.log("Starting delayed fetch...");

    const timer = setTimeout(() => {
      // Simulated API response
      const fakeData = {
        id: 1,
        name: "subalakshmi",
        email: "suba@gmail.com",
      };

      console.log("Data fetched after delay:", fakeData);
      setData(fakeData);
    }, 3000); // 3 seconds delay

    // Cleanup to avoid memory leaks
    return () => clearTimeout(timer);
  }, []); 
  // Runs only once when component mounts

  return (
    <div>
      <h1>Delayed API Fetch Example</h1>

      {data ? (
        <div>
          <h2>Name: {data.name}</h2>
          <p>Email: {data.email}</p>
        </div>
      ) : (
        <p>Loading data...</p>
      )}
    </div>
  );
}

function ButtonClickFetch() {
  const [user, setUser] = useState(null);

  const fetchUserData = () => {
    console.log("Fetching data...");

    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched User:", data);
        setUser(data);
      })
      .catch((error) => console.log("Error:", error));
  };

  return (
    <div>
      <h1>Button Click API Fetch</h1>

      <button onClick={fetchUserData}>
        Fetch User Data
      </button>

      {user && (
        <div style={{ marginTop: "20px" }}>
          <h2>Name: {user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default BasicUseEffect;
export {EmptyDependencyEffect, DependencyEffect, MultipleEffects, CleanupEffect, FetchDataSimulation, DynamicTitle, InputLogging, EvenCounterEffect, FetchUsers, DelayedFetch, ButtonClickFetch};
