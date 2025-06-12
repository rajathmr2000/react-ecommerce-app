import { useEffect } from 'react';
import ShippingForm from '../components/checkout/ShippingForm';
import CartSection from '../components/cart/CartSection';
import OrderSummary from '../components/cart/OrderSummary';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserCart, deleteCart } from '../redux/slices/cartSlice';
import { useAuth } from '../context/AuthContect';
import { saveAddress } from '../redux/slices/checkoutSlice';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const navigate = useNavigate()
  const { userId } = useAuth();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.cart);
  const { address } = useSelector((state => state.checkOut))

  const handleFormSubmit = (data) => {
    console.log("Shipping info submitted:", data);
    dispatch(saveAddress(data))
    navigate("/payment")
  };

  const handleRemove = (id) => {
    dispatch(deleteCart(id))
  };

  useEffect(() => {
    dispatch(fetchUserCart(userId))
  }, [dispatch, userId])


  if (loading) return <div>Loading...</div>

  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <div className="flex mb-6 space-x-4 text-sm font-medium">
          <span className="border-b-2 border-black pb-1">Address</span>
          <span className="text-gray-400">Payment</span>
        </div>
        <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
        <ShippingForm info={address} onSubmit={handleFormSubmit} />
      </div>

      <div>
        {items?.length > 0 ?
          <CartSection cartItems={items} onRemove={handleRemove} /> : null
        }
        <OrderSummary hidebutton />
      </div>
    </div>
  );
};

export default CheckoutPage;
