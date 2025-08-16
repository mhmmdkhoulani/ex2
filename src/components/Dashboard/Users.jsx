import React, { useEffect, useState } from "react";
import UserCard from "./UserCard";

function Users({ usersData, onDeleteUser }) {
  const [users, setUsers] = useState([]);

  function handleDeleteUser(userId) {
    onDeleteUser(userId);
  }
  useEffect(() => {
    setUsers(usersData);
  }, [usersData]);

  return (
    <div className="usersList">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onUserDeletion={handleDeleteUser} />
      ))}
    </div>
  );
}

export default Users;
