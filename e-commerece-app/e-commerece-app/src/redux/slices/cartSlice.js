import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/carts/user/${userId}`);
      if (!res.ok) throw new Error('Failed to fetch cart');
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ userId, productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/carts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          productId,
          quantity,
        }),
      });
      if (!res.ok) throw new Error('Failed to add to cart');
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateCart = createAsyncThunk(
  'cart/updateCart',
  async ({ cartId, quantity }, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/carts/${cartId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      if (!res.ok) throw new Error('Failed to update cart');
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteCart = createAsyncThunk(
  'cart/deleteCart',
  async (cartId, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://fake-ecommerce-app-api.onrender.com/carts/${cartId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete cart item');
      return cartId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchUserCart = createAsyncThunk(
  'cart/fetchUserCart',
  async (userId, { rejectWithValue }) => {
    try {
      const cartData = await axiosInstance.get(`/carts/user/${userId}`);
      
      // enrich products
      const enrichedCart = await Promise.all(
        cartData.map(async (item) => {
          const product = await axiosInstance.get(`/products/${item.productId}`);
          return { ...item, product };
        })
      );

      return enrichedCart;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Cart
      .addCase(updateCart.fulfilled, (state, action) => {
        state.items = state.items.map(item =>
          item.id === action.payload.id ? action.payload : item
        );
      })

      // Delete Cart
      .addCase(deleteCart.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      })

       .addCase(fetchUserCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});


export default cartSlice.reducer;
