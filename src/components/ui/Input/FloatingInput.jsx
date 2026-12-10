import { useEffect, useState } from "react";

import { CloseCircle } from "iconsax-reactjs";

function FloatingInput({
  label,
  value,
  name,
  type = "text",
  className = "",
  required,
  isDisabled = false,
  onChange = () => {},
  onValidation = () => {},
}) {
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);

  const hasValue = value?.length > 0;
  const shouldFloat = focused || hasValue;

  const handleTextChange = (text, name) => {
    onChange(text, name);
  };

  const handleBlur = () => {
    setFocused(false);
  };

  useEffect(() => {
    if (!value) return;
    onValidation(setError, name);
  }, [value]);

  return (
    <div id="float-label" className={`relative flex flex-col ${className}`}>
      <input
        value={value}
        name={name}
        type={type}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
        onChange={(e) => handleTextChange(e.target.value, e.target.name)}
        className={`peer w-full h-12 pr-2 pl-9 border ${isDisabled ? "opacity-70" : ""} bg-white text-sm lg:text-base text-404040 rounded-small hover:border-868686 ${hasValue ? "border-secondary-400 hover:border-secondary-400" : "border-adadad"} ${error ? "border-error-2!" : ""}`}
        autoComplete="off"
        readOnly={isDisabled}
        disabled={isDisabled}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
      />

      <label
        className={`peer-focus-within:scale-90 peer-focus-within:top-0 peer-focus-within:px-2 peer-focus-within:mr-2 ${shouldFloat ? "top-0 scale-90 px-2 mr-2 text-868686" : "mr-4 scale-100"} ${hasValue && !error ? "text-secondary!" : "text-adadad"} ${error ? "text-error-2" : ""} w-fit text-sm bg-white pointer-events-none absolute-y-center right-0 origin-top-right transition-all duration-200 ease-out`}
      >
        {required && <span className="text-error-3">*</span>} {label}
      </label>

      {hasValue && !isDisabled && (
        <button
          onClick={() => onChange("", name)}
          type="button"
          className="absolute-y-center left-2 flex-ic gap-2"
        >
          <CloseCircle size={20} />
        </button>
      )}
      {hasValue && error && (
        <p className="absolute top-13 right-2 text-[10px] font-IRANSansX-Medium text-error-2">
          {error}
        </p>
      )}
    </div>
  );
}

export default FloatingInput;
