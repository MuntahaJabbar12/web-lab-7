import React, { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");
  const handleChange = (event) => {
    setName(event.target.value);
  };
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Enter Your Name</h2>
      <input
        type="text"
        value={name} 
        onChange={handleChange} 
        placeholder="Type your name..."
      />
      <p style={{ marginTop: "20px" }}>
        {name ? `Hello, ${name}!` : "Your name will appear here"}
      </p>
    </div>
  );
}
export default UserForm;
