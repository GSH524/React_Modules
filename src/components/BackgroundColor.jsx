import React, { useState } from "react";

const BackgroundColor = () => {
  const colors = ["red", "blue", "green", "yellow", "purple"];

  const [color, setColor] = useState("white");

  const handleRandomColor = () => {
    const random = colors[Math.floor(Math.random() * colors.length)];
    setColor(random);
  };

  return (
    <div
      className="container p-4 my-5"
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: color,
        transition: "0.5s",
      }}
    >
      <h1 className="mb-4">Current Color: {color}</h1>

      <button className="btn btn-outline-dark px-4 py-2 my-5" onClick={handleRandomColor}>
        Random Colors
      </button>

      <button
        className="btn btn-secondary px-4 py-2 mx-2"
        onClick={() => setColor("white")}
      >
        RESET
      </button>
    </div>
  );
};

export default BackgroundColor;
