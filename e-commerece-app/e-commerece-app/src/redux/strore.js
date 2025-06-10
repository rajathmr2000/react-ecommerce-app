import { configureStore } from '@reduxjs/toolkit';
import productsReducer from "./slices/productsSlice";
import categoryReducer from "./slices/categoriesSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categories: categoryReducer
  },
});