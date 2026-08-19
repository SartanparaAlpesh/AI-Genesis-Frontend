export default function Card({ children }) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-gray-100">
      {children}
    </div>
  );
}