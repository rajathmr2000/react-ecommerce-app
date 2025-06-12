
import { useState } from 'react';
import { addToCart } from '../../redux/slices/cartSlice';
import { useAuth } from '../../context/AuthContect';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ImageWithFallback from '../ImageWithFallback';

const ProductDetails = ({ product }) => {
  const { userId } = useAuth();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();


  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCartClick = () => {
    dispatch(addToCart({ userId: userId, productId: product.id, quantity: quantity }))
    if (confirm(`Your product ${product.title} is added to your cart, Do you want to proceed to cart?`)) {
      navigate("/cart")
    } else {
      navigate('/', {
        replace: true,
        state: {}
      });
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((img, index) => (
          <div key={index} className="w-full aspect-square bg-gray-300 rounded" tabIndex={0}>
            <ImageWithFallback
              src={img}
              alt={`Product image ${index + 1}`}
              fallbackSrc={"https://picsum.photos/300"}
              width={350}
              height={300}
            />
          </div>
        ))}
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-28">
        <div>
          <h1 className="text-3xl font-semibold mb-2">{product.title}</h1>
          <p className="text-xl text-gray-700 mb-4">${product.price}</p>
          <p className="text-gray-600 mb-2">{product.description}</p>
          <p className="text-sm text-gray-500 mb-6">by {product.category}</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="sm:flex-col md:flex lg:flex xl:flex-row items-center gap-4">
            <button className="bg-black text-white px-6 py-3 rounded w-full" onClick={handleAddToCartClick}>
              Add to Cart - ${product.price * quantity}
            </button>

            <div className="flex items-center border rounded px-2 py-2 justify-center">
              <button onClick={handleDecrease} className="px-2 text-lg">-</button>
              <span className="px-4">{quantity}</span>
              <button onClick={handleIncrease} className="px-2 text-lg">+</button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row text-sm text-gray-500 gap-4">
            <p>Free standard shipping</p>
            <p className="underline cursor-pointer" tabIndex={0}>Free Returns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;