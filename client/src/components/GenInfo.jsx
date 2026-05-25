import React from "react";
import { useNavigate } from "react-router-dom";

const GenInfo = () => {
  const data = [
    {
      src: "/GenInfo/free-shipping.png",
      title: "Free Shipping",
      text: "On all orders",
    },
    {
      src: "/GenInfo/coins.png",
      title: "Payment Options",
      text: "COD, cards, mobile payments",
    },
    {
      src: "/GenInfo/product-return.png",
      title: "Free Returns",
      text: "Refunds within 7 days",
    },
    {
      src: "/GenInfo/support.png",
      title: "24/7 Support",
      text: "Always here to help",
    },
  ];

  return (
    <div className="flex justify-center items-center my-20">
      <ul className="grid grid-cols-1 gap-4 w-full max-w-screen-lg sm:grid-cols-2 lg:grid-cols-4">
        {data.map((elem, id) => (
          <li className="flex flex-col items-center p-4 bg-white" key={id}>
            <div className="flex-shrink-0 mb-2">
              <img
                src={elem.src}
                alt={elem.title}
                className="w-16 h-16 rounded-full bg-slate-200"
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase">{elem.title}</p>
              <p className="text-xs text-gray-500">{elem.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GenInfo;

export const Brands = ({ title = "Top Brands" }) => {
  const navigate = useNavigate();

  const data = [
    { src: "/GenInfo/adidas.jpg", name: "Adidas", to: "/search/adidas" },
    { src: "/GenInfo/nike.png", name: "Nike", to: "/search/nike" },
    { src: "/GenInfo/skechers.jpg", name: "Skechers", to: "/search/skechers" },
    { src: "/GenInfo/puma.jpg", name: "Puma", to: "/search/puma" },
  ];

  return (
    <div className="flex flex-col items-center my-16 w-full">
      <p className="mb-6 text-2xl font-bold">{title}</p>
      <div className="flex flex-wrap justify-center">
        {data.map((elem, id) => (
          <div
            key={id}
            className="relative w-[340px] h-[340px] mx-2 mb-6 hover:text-white">
            <div className="flex absolute top-4 justify-center items-center w-full">
              <p className="z-50 font-semibold logo">{elem.name}</p>
            </div>
            <img
              src={elem.src}
              alt={elem.name}
              className="object-cover w-full h-full"
            />
            <button
              onClick={() => navigate(elem.to)}
              className="flex absolute inset-0 justify-center items-center text-white bg-gray-800 opacity-0 transition-opacity duration-200 hover:opacity-80">
              Explore →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
