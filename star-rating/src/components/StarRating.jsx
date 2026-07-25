import { useState } from "react";
import { FaHeart } from "react-icons/fa";

export default function StarRating({ noOfStars = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  function handleClick(getCurrentIndex) {
    setRating(getCurrentIndex);
  }

  function handleMouseMove(getCurrentIndex) {
    setHover(getCurrentIndex);
  }

  function handleMouseLeave() {
    setHover(rating);
  }

  return (
    <div className="star-rating">
      {[...Array(noOfStars)].map((_, index) => {
        const currentIndex = index + 1;

        return (
          <FaStar
            key={currentIndex}
            size={40}
            onClick={() => handleClick(currentIndex)}
            onMouseMove={() => handleMouseMove(currentIndex)}
            onMouseLeave={handleMouseLeave}
            color={
              currentIndex <= (hover || rating)
                ? "#ffc107"
                : "#e4e5e9"
            }
            style={{ cursor: "pointer" }}
          />
        );
      })}
    </div>
  );
}