"use client";
import React from "react";

const products = [
  { id: 1, name: "Rice Bag", price: "PKR 3500", img: "/rice.jpeg" },
  { id: 2, name: "Cooking Oil", price: "PKR 550", img: "/oil.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Welcome to Kiryana Store
      </h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-4 flex items-center gap-6"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-28 h-28 object-cover rounded"
            />
            <div>
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-600">{item.price}</p>
              <button className="mt-3 bg-red-700 text-white px-4 py-2 rounded hover:bg-red-900">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
