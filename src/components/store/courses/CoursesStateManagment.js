import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  RowsOfPage: 10,
  PageNumber: 1,
  SortingCol: "cost",
  SortType: "asc",
  Query: null,
  CostDown: null,
  CostUp: null,
  TechCount: null,
  ListTech: null,
  courseLevelId: null,
  CourseTypeId: null,
  StartDate: null,
  EndDate: null,
  TeacheId: null,
};

const paramsSlice = createSlice({
  name: "param",
  initialState: initialState,
  reducers: {
    setRowsOfPage: (state, action) => {
      const { key, value } = action.payload;
      return { ...state, [key]: value };
    },
  },
});
export const { setRowsOfPage } = paramsSlice.actions;
export default paramsSlice.reducer;
