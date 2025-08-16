import useMobileView from "./hooks/useMobileView";
import Dashboard from "./components/Dashboard/Dashboard";
import "./style.css";
import { ThemeContext } from "./contexts/ThemeProvider";
import { useContext } from "react";
import RegisterForm from "./components/RegisterForm";
const App = () => {
  const isMobile = useMobileView();
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`App ${theme}`}>
      {isMobile && <p>You are using a mobile device</p>}
      <Dashboard />
      <RegisterForm />
    </div>
  );
};

export default App;
