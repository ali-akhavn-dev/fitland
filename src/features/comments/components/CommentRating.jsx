import { useState } from "react";

import Star from "@/components/ui/Icon/Star";

function CommentRating({ rating, setRating }) {
  const [hoverValue, setHoverValue] = useState(0);

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="flex-ic" dir="ltr">
      {stars.map((star) => {
        const hovered = star <= hoverValue;
        const selected = star <= (rating || 0);
        return (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(0)}
          >
            <Star size={28} fill={hovered || selected ? "#fb7649" : ""} />
          </button>
        );
      })}
    </div>
  );
}

export default CommentRating