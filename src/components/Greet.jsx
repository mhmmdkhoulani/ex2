import { useEffect } from "react";

const Greet = () => {
  useEffect();
  function copyHandler() {
    navigator.clipboard.writeText("Hey, stop copying my code!");
    alert("😡 I see you, stop stealing content!");
  }
  return (
    <div
      onCopy={copyHandler}
      style={{ padding: "20px", border: "1px solid #ccc" }}
    >
      <h1>Welcome to the Greeting Component!</h1>
      <p>This component is designed to greet users.</p>
    </div>
  );
};

export default Greet;
