import React, { forwardRef } from "react";

const SortMenu = forwardRef(
  ({ products, setData, isVisible, setVisibility }, ref) => {
    const sortBtns = [
      { name: "Best sellers", value: "rating", order: "-1" },
      { name: "Price: Low-High", value: "sellPrice", order: "1" },
      { name: "Price: High-Low", value: "sellPrice", order: "-1" },
    ];

    const toggleSortMenu = () => setVisibility((prev) => !prev);

    const handleSort = (btn) => {
      const { value, order } = btn;
      const sortedData = [...products].sort((a, b) => {
        if (value === "sellPrice") {
          return order === "1"
            ? a.sellPrice - b.sellPrice
            : b.sellPrice - a.sellPrice;
        }
        if (value === "rating") {
          return order === "1" ? a.rating - b.rating : b.rating - a.rating;
        }
        return 0;
      });
      setData(sortedData);
      setVisibility(false);
    };

    return (
      <div className="text-sm xs:mx-2 md:text-base" ref={ref}>
        <button
          className="px-4 border-gray-600 cursor-pointer border-1 sm:py-1 hover:bg-gray-900 hover:text-white"
          onClick={toggleSortMenu}
          aria-expanded={isVisible}
          aria-haspopup="true">
          Sort ↑↓
        </button>
        {isVisible && (
          <div className="flex absolute z-20 flex-col bg-white shadow-lg">
            {sortBtns.map((btn, id) => (
              <button
                className="pr-6 pl-4 w-full text-left border-gray-100 md:py-1 border-1 hover:bg-gray-900 hover:text-white"
                onClick={() => handleSort(btn)}
                key={id}>
                {btn.name}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  },
);

export default SortMenu;
