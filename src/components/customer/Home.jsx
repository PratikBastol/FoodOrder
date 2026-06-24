import { useState, useEffect } from "react";
import food from "../../assets/food.png";
import background from "../../assets/backgroundd.png";
import Button from "../../components/shared/Button";
import MenuCard from "../../components/customer/MenuCard";
import CategoryFilter from "../../components/customer/CategoryFilter";

export default function Home() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetch("http://localhost:3001/menu")
      .then((res) => res.json())
      .then((data) => {
        setMenu(data);
        setLoading(false);
      });
  }, []);

  const filteredMenu =
    selectedCategory === "all"
      ? menu
      : menu.filter(
          (item) =>
            item.subcategory === selectedCategory ||
            item.category === selectedCategory,
        );

  return (
    <>
      <div
        className="h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-14 h-screen flex justify-between items-center overflow-hidden">
          <section className="w-1/2 flex flex-col gap-6">
            <div className="flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-1 rounded-full w-fit text-sm font-medium">
              Fastest Cook Near You
            </div>
            <h1 className="text-[68px] font-bold text-white leading-tight">
              Are you <span className="text-orange-500">starving?</span>
            </h1>
            <p className="text-[18px] font-medium text-gray-200 leading-relaxed max-w-md">
              Within a few clicks, find meals that are accessible near you.
              Fresh, fast and delivered to your door.
            </p>
            <div className="flex gap-4 mt-2">
              <Button variant="primary">Order Now</Button>
              <Button variant="outlineWhite">View Menu</Button>
            </div>
          </section>
          <section className="w-1/2 flex justify-end">
            <img
              src={food}
              alt="food"
              className="h-[500px] min-h-[200px] object-contain w-full drop-shadow-2xl hover:-translate-y-3.5 ease-in transition-all"
            />
          </section>
        </div>
      </div>

      {/* <div className="mx-14 py-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-2">
          Our Menu
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Select a category to explore
        </p>

        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {loading ? (
          <p className="text-gray-500 text-center">Loading menu...</p>
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div> */}
    </>
  );
}
