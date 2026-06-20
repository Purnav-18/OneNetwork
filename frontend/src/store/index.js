import { configureStore } from '@reduxjs/toolkit';
import rechargeReducer from './rechargeSlice';

export const store = configureStore({
  reducer: {
    recharge: rechargeReducer,
  },
});
