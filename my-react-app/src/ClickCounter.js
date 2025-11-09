import React, { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1); 
  };
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Button clicked {count} times</h2>
      <button onClick={handleClick}>Click Me!</button>
    </div>
  );
}

export default ClickCounter;
