import { configureStore } from "@reduxjs/toolkit";
import signUpReducer from "./StateManager";

export const store = configureStore({
  reducer: {
    signUp: signUpReducer,
  },
});
