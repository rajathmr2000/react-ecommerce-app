import React from 'react'

export default function ProductCard({ name, price, picture }) {
   const defaultImage = 'https://via.placeholder.com/150';

  const handleImageError = (e) => {
    e.target.src = defaultImage;
  };
  return (
    <div className="flex flex-col gap-4 justify-end">
      <img src={picture} alt="product-image" className="bg-gray-500 h-70"/>
      <div>
      <div className="text-sm font-semibold">{name}</div>
      <div className="text-sm text-gray-700">${price}</div>
      </div>
    </div>
  );
}

