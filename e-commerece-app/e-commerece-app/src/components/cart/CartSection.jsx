import React from 'react';
import CartItem from './CartItem';
import {  useNavigate } from 'react-router-dom';
const CartSection = ({ cartItems, onRemove }) => {
  const navigate = useNavigate()
  const handleClick = () => {
  navigate('/', {
      replace: true,
      state: { message: 'Welcome back!' }
    });
  }
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Your cart</h2>
      <p className="mb-4 text-sm">Not ready to checkout? <span className="underline cursor-pointer" onClick={handleClick}>Continue Shopping</span></p>
      {cartItems.map(item => (
        <CartItem key={item.id} item={item} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default CartSection;
