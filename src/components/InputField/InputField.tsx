import React, { useState } from "react";
import { Loader2, Eye, EyeOff, X } from "lucide-react";
import type { InputFieldProps } from "./InputField.types.ts";
import "../../index.css";

const InputField: React.FC<InputFieldProps> = ({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = "outlined",
  size = "md",
  clearable,
  passwordToggle,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseStyles = "w-full rounded-xl focus:outline-none transition px-3";
  const sizeStyles = {
    sm: "text-sm py-1",
    md: "text-base py-2",
    lg: "text-lg py-3",
  };
  const variantStyles = {
    filled: "bg-gray-100 focus:ring-2 focus:ring-blue-500",
    outlined: "border border-gray-300 focus:ring-2 focus:ring-blue-500",
    ghost: "bg-transparent border-b border-gray-300 focus:border-blue-500",
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-medium">{label}</label>}

      <div className="relative flex items-center">
        <input
          type={passwordToggle && !showPassword ? "password" : "text"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            ${baseStyles}
            ${sizeStyles[size]}
            ${variantStyles[variant]}
            ${invalid ? "border-red-500 focus:ring-red-500" : ""}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        />

        {/* Loading spinner */}
        {loading && (
          <Loader2 className="animate-spin absolute right-2 w-5 h-5 text-gray-500" />
        )}

        {/* Clear button */}
       {clearable && value && !disabled && (
  <button
    type="button"
    onClick={() => onChange && onChange({ target: { value: "" } } as any)}
    className="absolute right-2 text-gray-500 hover:text-black"
  >
    <X size={16} />
  </button>
)}

        {/* Password toggle */}
        {passwordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 text-gray-500 hover:text-black"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {/* Helper or Error text */}
      {errorMessage ? (
        <p className="text-xs text-red-500">{errorMessage}</p>
      ) : (
        helperText && <p className="text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default InputField;
