import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserOrders } from '../redux/slices/ordersSlice';
import { useAuth } from '../context/AuthContect';
import { setFilter } from '../redux/slices/ordersSlice';
import LoaderOverlay from '../components/LoaderOverlay';

const OrdersPage = () => {
  const [filter, setFilterVal] = useState('Last 7 Days');
  const { userId } = useAuth();
  const dispatch = useDispatch();
  const { filteredOrders, status } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchUserOrders(userId))
  }, [dispatch, userId])

  useEffect(() => {
    dispatch(setFilter(filter))
  }, [dispatch, filter])

  if (status == "loading") return <LoaderOverlay />

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-2xl font-bold mb-2 sm:mb-0">My Orders</h1>
        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilterVal(e.target.value)}
        >
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last Year</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-left text-sm uppercase">
              <th className="p-3">Order No.</th>
              <th className="p-3">Customer Name</th>
              <th className="p-3">Payment Status</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Address</th>
              <th className="p-3">Order Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order?.id} className="border-b hover:bg-gray-50 text-sm">
                <td className="p-3">{order?.id}</td>
                <td className="p-3">{order?.shippingAddress?.firstName}</td>
                <td className="p-3">{order?.paymentStatus}</td>
                <td className="p-3">{order?.amount}</td>
                <td className="p-3">{order?.shippingAddress?.addressLine1}</td>
                <td className="p-3">{order?.date?.split("T")?.[0]}</td>
                <td className={`p-3 font-medium ${order?.orderStatus?.toUpperCase() !== 'CONFIRMED' ? 'text-red-500' : 'text-green-600'}`}>
                  {order?.orderStatus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
