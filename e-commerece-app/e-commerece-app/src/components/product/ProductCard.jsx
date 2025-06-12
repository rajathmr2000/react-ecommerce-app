import React from 'react';
import { useNavigate } from 'react-router-dom';
import ImageWithFallback from '../ImageWithFallback';

export default function ProductCard({ id, name, price, picture }) {
  const navigate = useNavigate();

  const handleProductClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="flex flex-col gap-4 justify-end" onClick={handleProductClick}>
      <ImageWithFallback 
        src={picture} 
        alt='product-image' 
        fallbackSrc={"https://picsum.photos/300"}
        width={400}
        height={400}
      />
      <div>
      <div className="text-sm font-semibold">{name}</div>
      <div className="text-sm text-gray-700">${price}</div>
      </div>
    </div>
  );
}

