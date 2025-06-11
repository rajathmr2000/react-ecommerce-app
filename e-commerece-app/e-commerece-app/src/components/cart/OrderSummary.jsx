import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const OrderSummary = ( {hidebutton}) => {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const { items, loading } = useSelector((state) => state.cart);

  if(loading) return <div>Loding...</div>

  const subtotal = items.reduce((sum, item) => sum + item?.product?.price * parseInt(item.quantity), 0);
  const shipping = 'Calculated at the next step';
  const total = subtotal;

  const onhandleCheckOut = () => {
    navigate("/checkout")
  }

  return (
    <div className="border p-4 rounded bg-white shadow">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>
      <input
        type="text"
        placeholder="Enter coupon code here"
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
        className="border px-3 py-2 w-full mb-4"
      />

      <div className="flex justify-between mb-2">
        <span>Subtotal</span>
        <span>${subtotal}</span>
      </div>

      <div className="flex justify-between mb-2">
        <span>Shipping</span>
        <span>{shipping}</span>
      </div>

      <div className="flex justify-between border-t pt-2 font-semibold mb-4">
        <span>Total</span>
        <span>${total}</span>
      </div>

      { !hidebutton && <button className="w-full py-3 bg-black text-white font-semibold rounded" onClick={onhandleCheckOut}>
        Continue to checkout
      </button>
      }
    </div>
  );
};

export default OrderSummary;
