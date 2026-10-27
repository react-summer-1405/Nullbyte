import { createSlice } from "@reduxjs/toolkit";

const initialState = { gmail: "", phoneNumber: "", password: "" };
const signUpSlice = createSlice({
  name: "signUp",
  initialState,
  reducers: {
    setGmail: (state, action) => {
      state.gmail = action.payload;
    },
    setPhoneNumber: (state, action) => {
      state.phoneNumber = action.payload;
    },
    resetSignUp: () => initialState,
  },
});

const viewSlice = createSlice({
  name: " view",
  initialState: { view: "grid" },
  reducers: {
    setView: (state, action) => {
      state.view = action.payload;
    },
    togleView: (state) => {
      state.view = state.View === "grid" ? "list" : "grid";
    },
  },
});
export const viewSliceReducer = viewSlice.reducer;
export const { setView, toggleView } = viewSlice.actions;
export const { setGmail, setPhoneNumber, resetSignUp } = signUpSlice.actions;
export default signUpSlice.reducer;
