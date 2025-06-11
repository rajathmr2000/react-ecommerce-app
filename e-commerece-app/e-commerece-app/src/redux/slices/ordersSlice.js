import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUserOrders = createAsyncThunk(
  'orders/fetchUserOrders',
  async (userId, { rejectWithValue }) => {
    try {
      // 1️⃣ Fetch orders list
      const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/orders/user/${userId}`);
      if (!res.ok) throw new Error("Failed to fetch orders");
      const orders = await res.json();

      // 2️⃣ Enrich each order with amount
      const enrichedOrders = await Promise.all(
        orders.map(async (order) => {
          const amount = await fetchOrderAmount(order);
          return { ...order, amount };
        })
      );

      return enrichedOrders;

    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    filteredOrders: [],
    status: 'idle',
    error: null,
    filter: 'Last 7 Days',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
      state.filteredOrders = filterOrdersByDate(state.orders, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders = action.payload;
        state.filteredOrders = filterOrdersByDate(action.payload, state.filter);
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});


const filterOrdersByDate = (orders, filter) => {
  const now = new Date();
  let days = 0;

  switch (filter) {
    case 'Last 7 Days':
      days = 7;
      break;
    case 'Last 30 Days':
      days = 30;
      break;
    case 'Last Year':
      days = 365;
      break;
    default:
      return orders;
  }

  return orders.filter(order => {
    const orderDate = new Date(order.date);
    const diffTime = Math.abs(now - orderDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= days;
  });
};


const fetchOrderAmount = async (order) => {
  let total = 0;
  
  for (const item of order.products) {
    const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/products/${item.productId}`);
    const product = await res.json();
    total += product.price * item.quantity;
  }
  
  return total;
};

export const { setFilter } = ordersSlice.actions;

export default ordersSlice.reducer;
