import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  address: null,
  payment: null
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    saveAddress: (state, action) => {
      state.address = action.payload;
    },
    savePayment: (state, action) => {
      state.payment = action.payload;
    },
    clearCheckout: () => initialState
  }
});

export const { saveAddress, savePayment, clearCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
