import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./store/store";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  name: string;
  value: number;
  
}

const initialState: CounterState = {
  value: 0,
  name: "Chandra",
 
};

const counterSlicer = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increament: (state) => {
      state.value += 1;
    },

    decreament: (state) => {
      state.value -= 1;
    },

    setZero: (state) => {
      state.value = 0;
    },

    increamentTen: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increament, decreament, setZero } = counterSlicer.actions;
export const selectCount = (state: RootState) => state.counter.value;
export default counterSlicer.reducer;
