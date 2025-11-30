import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const LikeApp = () => {
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);
  const [userReaction, setUserReaction] = useState(0);

  const handleLike = () => {
    if (userReaction === 1) {
      setLikeCount(likeCount - 1);
      setUserReaction(0);
    } else if (userReaction === -1) {
      setDislikeCount(dislikeCount - 1);
      setLikeCount(likeCount + 1);
      setUserReaction(1);
    } else {
      setLikeCount(likeCount + 1);
      setUserReaction(1);
    }
  };

  const handleDislike = () => {
    if (userReaction === -1) {
      setDislikeCount(dislikeCount - 1);
      setUserReaction(0);
    } else if (userReaction === 1) {
      setLikeCount(likeCount - 1);
      setDislikeCount(dislikeCount + 1);
      setUserReaction(-1);
    } else {
      setDislikeCount(dislikeCount + 1);
      setUserReaction(-1);
    }
  };

  return (
    <div className="container mt-5 text-center">
      <div className="post p-4 mb-4 border rounded shadow-sm">
        <h4>This is an amazing React tutorial!</h4>
      </div>

      <div className="d-flex justify-content-center gap-4">
        <button
          className={`like-btn btn btn-lg ${
            userReaction === 1 ? "btn-success" : "btn-outline-success"
          }`}
          onClick={handleLike}
        >
          👍 {likeCount}
        </button>

        <button
          className={`dislike-btn btn btn-lg ${
            userReaction === -1 ? "btn-danger" : "btn-outline-danger"
          }`}
          onClick={handleDislike}
        >
          👎 {dislikeCount}
        </button>
      </div>
    </div>
  );
};

export default LikeApp;
