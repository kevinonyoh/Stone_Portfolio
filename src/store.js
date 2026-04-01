import { configureStore } from "@reduxjs/toolkit";
import textReducer from "./tabSlice";

export const store = configureStore({
  reducer: {
    text: textReducer,
  },
});
export default store;