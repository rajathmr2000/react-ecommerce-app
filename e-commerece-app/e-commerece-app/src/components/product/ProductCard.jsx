import React from 'react'

export default function ProductCard({ name, price, picture }) {
  return (
    <div className="flex flex-col  justify-end p-4">
      <img src={picture} alt="product-image" className='bg-gray-100 h-60'/>
      <div className="text-sm font-semibold">{name}</div>
      <div className="text-sm text-gray-700">${price}</div>
    </div>
  );
}

