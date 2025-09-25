import React from "react";

function GreetingApp({ name }) {
  return (
    <div
      style={{
        backgroundColor: "#87CEFA",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
        margin: "20px",
      }}
    >
      <h2>Hello, I'm {name}!</h2>
    </div>
  );
}

export default GreetingApp;
