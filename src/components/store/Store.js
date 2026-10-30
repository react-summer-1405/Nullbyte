import { configureStore } from "@reduxjs/toolkit";
import signUpReducer, { viewSliceReducer } from "./StateManager";
import paramReducer from "./courses/CoursesStateManagment";
export const store = configureStore({
  reducer: {
    signUp: signUpReducer,
    view: viewSliceReducer,
    params: paramReducer,
  },
});
