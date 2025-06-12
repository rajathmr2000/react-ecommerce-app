import { useEffect } from 'react';
import CartSection from '../components/cart/CartSection';
import OrderSummary from '../components/cart/OrderSummary';
import OrderInformation from '../components/cart/OrderInformation';
import { useAuth } from '../context/AuthContect';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserCart, deleteCart } from '../redux/slices/cartSlice';
import LoaderOverlay from '../components/LoaderOverlay';

const CartPage = () => {
  const { userId } = useAuth();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.cart);

  console.log(items)

  useEffect(() => {
    dispatch(fetchUserCart(userId))
  }, [userId,dispatch])

  const handleRemove = (id) => {
    dispatch(deleteCart(id))
  };

  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <CartSection cartItems={items} onRemove={handleRemove} />
        <OrderInformation />
      </div>
      <div>
        { items?.length > 0 ? 
          <OrderSummary /> : null
        }
      </div>
      {
        loading ? <LoaderOverlay /> : null
      }
    </div>
  );
};

export default CartPage;
