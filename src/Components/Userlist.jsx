import { useState, useEffect } from "react";

function Userlist() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // fetch runs once on mount
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []); // empty deps = run only once

  return (
    <div>
      <h1>🌍 User List</h1>
      {users.length === 0 ? (
        <p>Loading users...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Userlist;