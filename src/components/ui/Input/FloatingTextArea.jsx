import { useState } from "react";

function FloatingTextArea({ label, value, name, onChange = () => {} }) {
  const [isActive, setIsActive] = useState(false);

  const handleTextChange = (text) => {
    onChange(text);

    if (text !== "") {
      setIsActive(true);
    } else {
      setIsActive(false);
    }
  };

  return (
    <div id="float-label" className="relative flex flex-col">
      <textarea
        name={name}
        value={value}
        onChange={(e) => handleTextChange(e.target.value)}
        rows={3}
        className="w-full min-h-20 md:min-h-36 px-2 py-2 border border-adadad bg-white text-404040 rounded-small outline-secondary peer"
      ></textarea>

      <label
        className={`peer-focus-within:scale-90 peer-focus-within:-top-2.5 peer-focus-within:px-2 peer-focus-within:mr-2 ${isActive ? "-top-2.5 scale-90 px-2" : "top-2 scale-100"} w-fit absolute right-0 px-1 mr-2  text-neutral-black text-sm bg-white pointer-events-none origin-top-right transition-all duration-200 ease-out`}
      >
        {label}
      </label>
    </div>
  );
}

export default FloatingTextArea;
