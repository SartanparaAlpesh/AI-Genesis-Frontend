export default function Button({
  children,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-[1.02]
         focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    >
      {children}
    </button>
  );
}