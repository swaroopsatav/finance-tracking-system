import { motion } from "framer-motion";

export default function Card({
  title,
  value,
  children,
  icon,
  actions,
  color = "blue",
  className = "",
}) {
  const colorMap = {
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600",
    purple: "text-purple-600",
    yellow: "text-yellow-600",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`
        bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6
        transition duration-300 border border-white/20
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-3">

        <div className="flex items-center gap-2">
          {icon && <span className="text-xl">{icon}</span>}
          <h3 className="text-sm text-gray-500">{title}</h3>
        </div>

        {actions && <div>{actions}</div>}
      </div>

      {/* Value */}
      {value && (
        <p className={`text-2xl font-bold ${colorMap[color]}`}>
          {value}
        </p>
      )}

      {/* Content */}
      {children && (
        <div className="mt-3 text-sm text-gray-600">
          {children}
        </div>
      )}
    </motion.div>
  );
}