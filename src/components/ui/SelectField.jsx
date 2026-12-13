import { useState } from "react";

import { CloseCircle } from "iconsax-reactjs";

import Tick from "./Icon/Tick";

function SelectField({
  options = [],
  label,
  value,
  name,
  type = "text",
  onChange,
  required,
  className = "",
  optionsClassName = "",
}) {
  const [focused, setFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const hasValue = value?.length > 0;

  const shouldFloat = focused || hasValue;

  const selectedOption = options.find((option) => option.value === value);

  const handleFocus = () => {
    setFocused(true);
    setIsOpen(true);
  };

  const handleBlur = () => {
    setFocused(false);
    setIsOpen(false);
  };

  const selectOption = (option) => {
    setIsOpen(false);
    onChange?.(option.value, name);
  };

  return (
    <div
      id="float-label"
      className={`relative h-12 flex flex-col ${className}`}
    >
      <input
        value={selectedOption?.label ?? value}
        onChange={() => onChange(value, name)}
        name={name}
        type={type}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`peer w-full h-12 px-2 border bg-white text-404040 rounded-small hover:border-868686 ${selectedOption ? "border-secondary-400 hover:border-secondary-400" : "border-adadad"}`}
        autoComplete="off"
      />

      <label
        className={`absolute ${shouldFloat ? "-top-2.25 scale-90 px-2 mr-2 text-868686" : "absolute-y-center right-0 mr-4 scale-100"} ${selectedOption ? "text-secondary!" : "text-adadad"} w-fit text-sm bg-white pointer-events-none transition-all duration-180 ease-out`}
      >
        {required && <span className="text-error-3">*</span>} {label}
      </label>

      {selectedOption && (
        <button
          onClick={() => onChange("", name)}
          type="button"
          className="absolute-y-center left-2 flex-ic gap-2"
        >
          <CloseCircle size={20} />
        </button>
      )}

      {/* Options */}
      <div
        className={`dropdown absolute inset-x-0 top-14 z-20 max-h-60 overflow-auto rounded-small transition-all ease-in-out duration-300 origin-[60px_0] ${isOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"} shadow-[0_4px_15px_4px_rgba(0,0,0,0.1)] ${optionsClassName}`}
      >
        <ul className="bg-white rounded-small p-2 space-y-4 cursor-pointer">
          {options.map((option) => {
            const selected = option.value === selectedOption?.value;

            return (
              <li
                onClick={() => selectOption(option)}
                key={option.value}
                className="px-2 py-2 rounded-small hover:bg-f9f9f9 flex-between transition-colors"
              >
                {option.label}
                {selected && <Tick className="scale-120" />}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default SelectField;
