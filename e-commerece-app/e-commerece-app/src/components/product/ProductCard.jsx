import React from 'react';
import { useNavigate } from 'react-router-dom';


export default function ProductCard({ id, name, price, picture }) {
  const defaultImage = 'https://via.placeholder.com/150';
  const navigate = useNavigate();

  const handleImageError = (e) => {
    e.target.src = defaultImage;
  };

  const handleProductClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="flex flex-col gap-4 justify-end" onClick={handleProductClick}>
      <img src={picture} alt="product-image" className="bg-gray-500 h-70"/>
      <div>
      <div className="text-sm font-semibold">{name}</div>
      <div className="text-sm text-gray-700">${price}</div>
      </div>
    </div>
  );
}

