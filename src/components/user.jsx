import React, { useEffect, useState } from "react";

function UserListProject() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched Users:", data);
        setUsers(data);
      })
      .catch((error) => console.log("Error fetching users:", error));
  }, []); 
  // Runs once when the component mounts

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserListProject;
