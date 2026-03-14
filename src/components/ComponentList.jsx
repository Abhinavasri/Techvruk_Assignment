import React from "react";

function ComponentList({ components, selected, setSelected }) {

  return (
    <div style={{
      padding: "20px",
      borderLeft: "1px solid #ccc",
      height: "100%"
    }}>

      <h3>Components</h3>

      {components.map((item) => (
        <div
          key={item.id}
          onClick={() => setSelected(item.id)}
          style={{
            padding: "10px",
            marginTop: "5px",
            cursor: "pointer",
            backgroundColor:
              selected === item.id ? "#d4edda" : "#f5f5f5"
          }}
        >
          {item.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;