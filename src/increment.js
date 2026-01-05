import { useState } from "react";

function Increment() {
  const [count, setCount] = useState(0);

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2"
  };

  const boxStyle = {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    width: "300px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "5px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px"
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2>Increment / Decrement App</h2>
        <h1>{count}</h1>

        <button
          style={buttonStyle}
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          style={buttonStyle}
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default Increment;
