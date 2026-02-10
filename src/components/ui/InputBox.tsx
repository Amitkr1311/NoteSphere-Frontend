interface InputProps{
    ref?         : React.Ref<HTMLInputElement>;
    placeholder : string;
    type?       : string;
    className?  : string;
}

export function InputBox({ ref, placeholder, type, className }: InputProps) {
  return (
    <div className="mb-4">
      <input
        placeholder={placeholder}
        ref={ref}
        type = {type}
        className={`w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-gray-800 transition ${className || ''}`}
      />
    </div>
  );
}
