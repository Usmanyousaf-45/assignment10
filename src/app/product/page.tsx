"use client";

import React from "react";

const Products: React.FC = () => {
  const products = [
    { id: 1, name: "Panadol", price: "Rs. 50", description: "Pain relief tablet" },
    { id: 2, name: "Disprin", price: "Rs. 30", description: "For headache & pain" },
    { id: 3, name: "Vitamin C", price: "Rs. 200", description: "Boosts immunity" },
  ];

  return (
    <section className="text-center space-y-6">
      <h2 className="text-3xl font-bold">Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md p-6 rounded-xl border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-blue-600 font-bold mt-2">{product.price}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
