import { configureStore } from '@reduxjs/toolkit';
import productsReducer from "./slices/productsSlice";
import categoryReducer from "./slices/categoriesSlice";
import cartReducer from "./slices/cartSlice";
import checkoutReducer from "./slices/checkoutSlice";
import orderReducer from "./slices/ordersSlice";
import orderPlacementReducer from "./slices/orderPlacement";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categories: categoryReducer,
    cart: cartReducer,
    checkOut: checkoutReducer,
    order: orderReducer,
    orderPlacement: orderPlacementReducer
  },
});