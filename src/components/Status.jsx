import React, { useState } from "react";

const Status = () => {
  const [isOnline, setIsOnline] = useState(true);  
  const [isTextVisible, setIsTextVisible] = useState(true); 
  const handleReset = () => {
    setIsOnline(true);
    setIsTextVisible(true);
  };

  return (
    <div
      className="container py-5"
      style={{ maxWidth: "600px", transition: "0.3s" }}
    >
      <div className="card p-4 mb-4 shadow-sm">
        <h4 className="mb-3">Status APP</h4>
        <button
          style={{
            color: isOnline ? "green" : "red",
            fontWeight: "bold",
            transition: "0.3s",
            fontSize: "18px",
          }}
        >
          {isOnline ? "🟢 Online" : "🔴 Offline"}
        </button>
        <button
          className="btn btn-primary my-2"
          onClick={() => setIsOnline(!isOnline)}
        >
          Toggle Status
        </button>
      </div>
      <div className="card p-4 shadow-sm">
        <h4 className="mb-3">Text Visibility</h4>
        {isTextVisible && (
          <p
            style={{
              transition: "opacity 0.4s",
              fontSize: "16px",
            }}
          >
            Gudipati Srihari
          </p>
        )}
        <button
          className="btn btn-warning"
          onClick={() => setIsTextVisible(!isTextVisible)}
        >
          {isTextVisible ? "Hide Content" : "Show Content"}
        </button>
      </div>
      <div className="text-center mt-4">
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset All
        </button>
      </div>
    </div>
  );
};

export default Status;
