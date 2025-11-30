import React, { useState } from "react";

const ProgressBar = () => {
  const [progress, setProgress] = useState(0);
  const [customValue, setCustomValue] = useState("");
  const increaseProgress = () => {
    setProgress((prev) => Math.min(prev + 10, 100));
  };
  const decreaseProgress = () => {
    setProgress((prev) => Math.max(prev - 10, 0));
  };
  const resetProgress = () => {
    setProgress(0);
    setCustomValue("");
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    let num = Number(customValue);
    if (!isNaN(num)) {
      setProgress(Math.min(Math.max(num, 0), 100));
    }
  };
  const getColor = () => {
    if (progress <= 30) return "bg-danger";
    if (progress <= 70) return "bg-warning";
    return "bg-success";
  };

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">Dynamic Progress Bar</h2>

      <p className="progress-text fw-bold">Progress: {progress}%</p>

      <div className="progress" style={{ height: "30px" }}>
        <div
          className={`progress-bar ${getColor()}`}
          role="progressbar"
          style={{
            width: `${progress}%`,
            transition: "width 0.5s ease-in-out",
          }}
        ></div>
      </div>

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          className="btn btn-danger"
          onClick={decreaseProgress}
          disabled={progress === 0}
        >
          -
        </button>

        <button
          className="btn btn-success"
          onClick={increaseProgress}
          disabled={progress === 100}
        >
          +
        </button>

        <button className="btn btn-secondary" onClick={resetProgress}>
          Reset
        </button>
      </div>

      <form
        onSubmit={handleCustomSubmit}
        className="d-flex justify-content-center align-items-center gap-3 mt-4"
      >
        <input
          type="number"
          className="form-control w-25"
          placeholder="Enter %"
          value={customValue}
          onChange={(e) => setCustomValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Set
        </button>
      </form>
    </div>
  );
};

export default ProgressBar;
