import { Button } from "bootstrap";
import React from "react";
import { Link } from "react-router-dom";

const Starting = () => {
  return (
    <>
      <div className="container p-2  bg-secondary d-flex justify-content-center mt-2">
        <Link to={"/bgcolor"}>
          <button className="btn btn-outline-light fw-bold mt-2 mx-3">
            BGAPP
          </button>
        </Link>
        <Link to={"/status"}>
          <button className="btn btn-outline-light fw-bold mt-2 mx-3">
            StatusAPP
          </button>
        </Link>
        <Link to={"/quotes"}>
          <button className="btn btn-outline-light fw-bold mt-2 mx-3">
            QuotesAPP
          </button>
        </Link>
        <Link to={"/progressbar"}>
          <button className="btn btn-outline-light fw-bold mt-2 mx-3">
            ProgressAPP
          </button>
        </Link>
        <Link to={"/likeapp"}>
          <button className="btn btn-outline-light fw-bold mt-2 mx-3">
            LikeAPP
          </button>
        </Link>
      </div>
    </>
  );
};

export default Starting;
