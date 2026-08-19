export default function FeatureCard({
  icon,
  title,
  description,
  onClick,
}) {
  return (
  <div
  onClick={onClick}
  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100"
>

      <div className="text-4xl">
        {icon}
      </div>

      <h2 className="text-xl font-bold text-gray-800 mt-4">
        {title}
      </h2>

      <p className="text-gray-500 mt-2">
        {description}
      </p>

    </div>
  );
}