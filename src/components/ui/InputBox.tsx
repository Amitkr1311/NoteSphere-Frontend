import type { ReactElement } from "react";

interface InputProps {
    ref?         : React.Ref<HTMLInputElement>;
    placeholder  : string;
    type?        : string;
    className?   : string;
    disabled?    : boolean;
    icon?        : ReactElement;
}

export function InputBox({ ref, placeholder, type, className, disabled, icon }: InputProps) {
  return (
    <div className="mb-4 relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
          {icon}
        </div>
      )}
      <input
        placeholder={placeholder}
        ref={ref}
        type={type}
        disabled={disabled}
        className={`w-full ${icon ? "pl-10" : "px-4"} pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-gray-800 transition ${disabled ? "opacity-60 cursor-not-allowed bg-gray-100" : ""} ${className || ''}`}
      />
    </div>
  );
}
