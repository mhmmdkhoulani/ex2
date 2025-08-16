import React, { useState, useRef, useEffect } from "react";
import useMobileView from "../../hooks/useMobileView";
function UserForm({ onAddUser }) {
  const [userData, setUserData] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const isMobile = useMobileView();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
    inputRef.current.value = "Mohammad";
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (userData.name && userData.email) {
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
      };
      onAddUser(newUser);
      setUserData({ name: "", email: "" });
      setError("");
    } else {
      setError("Please fill in all fields");
    }
  };

  return (
    <div className="userForm">
      {!isMobile && (
        <form onSubmit={handleSubmit}>
          <h2>Add New User</h2>
          <input
            type="text"
            placeholder="Name"
            value={userData.name}
            ref={inputRef}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />
          <span className="error-message">{error}</span>
          <button type="submit">Add User</button>
        </form>
      )}
    </div>
  );
}

export default UserForm;
