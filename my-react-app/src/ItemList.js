import React from "react";

function ItemList() {
  const items = ["Apple", "Banana", "Orange"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Fruit List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
