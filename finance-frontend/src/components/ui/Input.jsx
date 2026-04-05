export default function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="w-full">

      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-600 mb-1">
          {label}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
        className={`
          w-full p-2 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-400 focus:border-transparent
          outline-none transition duration-200
          bg-white/80 backdrop-blur-sm
          ${error ? "border-red-500" : ""}
          ${className}
        `}
      />

      {/* Error */}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}

    </div>
  );
}