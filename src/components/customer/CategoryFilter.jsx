import burger from "../../assets/burger.png";
import pizza from "../../assets/pizza.png";
import momo from "../../assets/momo.png";
import noodles from "../../assets/noodles.png";
import rice from "../../assets/rice.png";
import drinks from "../../assets/drinks.png";
import all from "../../assets/all.jpg";

const categories = [
  { id: "all", label: "All", image: all },
  { id: "Burgers", label: "Burgers", image: burger },
  { id: "Pizza", label: "Pizza", image: pizza },
  { id: "Momo", label: "Momo", image: momo },
  { id: "Noodles", label: "Noodles", image: noodles },
  { id: "Rice Dishes", label: "Rice", image: rice },
  { id: "drinks", label: "Drinks", image: drinks },
];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex gap-6 justify-center my-10 flex-wrap">
      {categories.map((cat) => (
        <div
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center gap-2 cursor-pointer group`}
        >
          <div
            className={`w-20 h-20 rounded-full overflow-hidden border-4 transition-all duration-300
              ${
                selected === cat.id
                  ? "border-orange-500 shadow-lg shadow-orange-200 scale-110"
                  : "border-gray-200 hover:border-orange-300 hover:scale-105"
              }`}
          >
            {cat.image ? (
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-orange-500 flex items-center justify-center text-2xl"></div>
            )}
          </div>

          <span
            className={`text-sm font-semibold transition-all
              ${selected === cat.id ? "text-orange-500" : "text-gray-600 group-hover:text-orange-400"}`}
          >
            {cat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
