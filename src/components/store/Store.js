import { configureStore } from "@reduxjs/toolkit";
import signUpReducer, { viewSliceReducer } from "./StateManager";

export const store = configureStore({
  reducer: {
    signUp: signUpReducer,
    view: viewSliceReducer,
  },
});
