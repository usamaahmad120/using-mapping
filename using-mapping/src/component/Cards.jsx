import React from 'react'
import { products } from '../product'

function Cards() {
  return (
    <div className="w-[60rem] h-auto border-2 flex flex-col justify-center items-center mx-auto">
      {products.map((item) => (
        <div key={item.id} className="border-2 mt-6 mb-5 p-4 w-[50%]">
          <h1 className="text-xl font-bold">{item.name}</h1>
          <p className="text-gray-600">{item.description || "No description"}</p>
          <span className="block text-sm text-blue-600">{item.category}</span>
          <p className="text-lg font-semibold">${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Cards