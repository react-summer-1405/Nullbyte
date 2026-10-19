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
export const { setGmail, setPhoneNumber, resetSignUp } = signUpSlice.actions;
export default signUpSlice.reducer;
