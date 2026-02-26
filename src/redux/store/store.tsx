import { configureStore } from "@reduxjs/toolkit";
import CountereSlicer from "../CounterSlice";
export const store = configureStore({
  reducer: {
    counter: CountereSlicer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch