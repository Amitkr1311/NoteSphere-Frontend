import { configureStore } from "@reduxjs/toolkit";
import contentReducer from "./contentSlice";

export const store = configureStore({
  reducer: {
    content: contentReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
