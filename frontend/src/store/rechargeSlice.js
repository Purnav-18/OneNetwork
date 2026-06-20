import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mobileNumber: '',
  network: null, // operator object
  selectedPlan: null, // plan object
  step: 1, // step tracker 1-6
};

const rechargeSlice = createSlice({
  name: 'recharge',
  initialState,
  reducers: {
    setMobileNumber: (state, action) => {
      state.mobileNumber = action.payload;
    },
    setNetwork: (state, action) => {
      state.network = action.payload;
    },
    setSelectedPlan: (state, action) => {
      state.selectedPlan = action.payload;
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1;
    },
    resetRecharge: (state) => {
      state.mobileNumber = '';
      state.network = null;
      state.selectedPlan = null;
      state.step = 1;
    },
  },
});

export const {
  setMobileNumber,
  setNetwork,
  setSelectedPlan,
  setStep,
  nextStep,
  prevStep,
  resetRecharge,
} = rechargeSlice.actions;

export default rechargeSlice.reducer;
