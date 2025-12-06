import React from "react";
import ReactDOM from "react-dom/client";
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems:"center",
      gap:"10px",
      marginTop:"40px"
    }}>
      <h1>{count}</h1>

      <div style={{ display:"flex", gap:"10px" }}>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Counter />
);
