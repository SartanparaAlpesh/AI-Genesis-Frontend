export default function Button({
  children,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl px-4 py-3 font-semibold transition-all duration-200
      ${
        disabled
          ? "bg-violet-400 text-white cursor-not-allowed opacity-80"
          : "bg-violet-600 text-white hover:bg-violet-700 hover:brightness-105 hover:shadow-md hover:shadow-violet-500/20 active:scale-[0.99] cursor-pointer"
      }
      focus:outline-none focus:ring-2 focus:ring-violet-500 ${className}`}
    >
      {children}
    </button>
  );
}