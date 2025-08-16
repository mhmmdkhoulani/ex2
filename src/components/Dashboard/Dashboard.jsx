import React, { useContext } from "react";
import Users from "./Users";
import UserForm from "./UserForm";
import useFetch from "../../hooks/useFetch";
import { useEffect } from "react";
import { ThemeContext } from "../../contexts/ThemeProvider";
function Dashboard() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const [users, setUsers] = React.useState([]);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    if (data) {
      setUsers(data);
    }
  }, [data]);

  function handleDeleteUser(userId) {
    setUsers(users.filter((user) => user.id !== userId));
  }
  function handleAddUser(user) {
    setUsers([user, ...users]);
  }

  return (
    <div>
      <h1>Welcome to the users Dashboard {theme} mode</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <div className="dashboardContent">
        <div className="left">
          <div>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Users usersData={users} onDeleteUser={handleDeleteUser} />
            )}
          </div>
        </div>
        <div className="right">
          <UserForm onAddUser={handleAddUser} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
