import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice.js';  

export const Store = configureStore({
  reducer: {
    products: productsReducer,  
  },
});