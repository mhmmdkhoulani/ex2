import React from "react";

function UserCard({ user, onUserDeletion }) {
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <button onClick={() => onUserDeletion(user.id)}>Delete User</button>
    </div>
  );
}

export default UserCard;
