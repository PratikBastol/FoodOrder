import Button from "../shared/Button";

export default function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <span className="text-xs text-orange-500 font-semibold uppercase tracking-wide">
          {item.subcategory || item.category}
        </span>

        <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>

        <p className="text-sm text-gray-500 leading-relaxed">
          {item.description}
        </p>

        <div className="flex justify-between items-center mt-2">
          <span className="text-orange-500 font-bold text-lg">
            {item.price}
          </span>
          <Button variant="primary">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
