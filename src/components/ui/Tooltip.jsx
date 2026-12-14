import { useState } from "react";

const VALID_POSITIONS = ["top", "bottom"];

function Tooltip({
  children,
  message = "تولتیپ",
  tooltipClass = "",
  position = "top",
}) {
  const [isVisible, setIsVisible] = useState(false);

  position = VALID_POSITIONS.includes(position) ? position : "top";

  const showTooltip = () => setIsVisible(true);
  const hideTooltip = () => setIsVisible(false);

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
    >
      {children}
      {isVisible && (
        <div className={`tooltip ${tooltipClass} tooltip-${position}`}>
          <p className="text-sm">{message}</p>
        </div>
      )}
    </div>
  );
}

export default Tooltip;
