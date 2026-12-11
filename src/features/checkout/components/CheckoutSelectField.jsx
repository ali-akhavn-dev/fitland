import { useEffect, useRef, useState } from "react";

import { CloseCircle } from "iconsax-reactjs";

import Tick from "@/components/ui/Icon/Tick";

function CheckoutSelectField({
  options = [],
  label,
  value,
  geocodeValue,
  name,
  type = "text",
  onChange,
  required,
  className = "",
  optionsClassName = "",
}) {
  const [focused, setFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const selectWrapperRef = useRef(null);

  const hasValue = value?.length > 0;
  const shouldFloat = focused || hasValue;
  const isDisabled = hasValue && geocodeValue;

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    if (!selectWrapperRef.current) return;
    selectWrapperRef.current.scrollTop = 0;
  }, [selectedOption]);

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

  useEffect(() => {
    if (!geocodeValue) return;
    const option = options.find((option) => option.label.includes(value));

    onChange(option?.value, name);
  }, [geocodeValue, options]);

  return (
    <div
      id="float-label"
      className={`relative h-12 flex flex-col ${className}`}
    >
      <input
        readOnly={isDisabled}
        value={selectedOption?.label ?? value}
        name={name}
        type={type}
        onChange={() => onChange(value, name)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`selection:bg-transparent peer w-full h-12 px-2 border bg-white text-404040 rounded-small hover:border-868686 cursor-pointer ${isDisabled ? "opacity-70" : ""} ${selectedOption ? "border-secondary-400 hover:border-secondary-400" : "border-adadad"}`}
        autoComplete="off"
        disabled={isDisabled}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
      />

      <label
        className={`absolute ${shouldFloat ? "-top-2.25 scale-90 px-2 mr-2 text-868686" : "absolute-y-center right-0 mr-4 scale-100"} ${selectedOption ? "text-secondary!" : "text-adadad"} w-fit text-sm bg-white pointer-events-none transition-all duration-200 ease-out`}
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
      {options.length > 0 && (
        <div
          className={`dropdown w-9/10 mx-auto lg:w-auto max-h-[140px] absolute inset-x-0 top-14 z-20 lg:max-h-46 overflow-auto rounded-small transition-all ease-in-out duration-180 origin-[60px_0] ${isOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"} shadow-[0_0_6px_2px_rgba(0,0,0,0.08)] ${optionsClassName}`}
          ref={selectWrapperRef}
        >
          <ul className="bg-white rounded-small p-2 space-y-2 cursor-pointer">
            {options.map((option) => {
              const selected = option.value === selectedOption?.value;

              return (
                <li
                  onClick={() => selectOption(option)}
                  key={option.value}
                  className="px-2 py-2 rounded-small hover:bg-f9f9f9 flex-between text-sm transition-colors"
                >
                  {option.label}
                  {selected && <Tick className="scale-120" />}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CheckoutSelectField;
