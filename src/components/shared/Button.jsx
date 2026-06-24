export default function Button({ children, onClick, variant = "primary" }) {
  const base =
    "px-6 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer";

  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    outline:
      "border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",
    outlineWhite:
      "border-2 border-white text-white hover:bg-white hover:text-orange-500",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}
