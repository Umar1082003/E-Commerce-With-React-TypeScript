import { createSlice } from "@reduxjs/toolkit";


interface ICategoryState {
  records: {id: number, title: string, prefix: string, img: string}[];
  loading: "idle" | "pending" | "succeeded" | "failed",
  error: string | null,
}

const initialState: ICategoryState = {
  records: [],
  loading: "idle",
  error: null,
};

const CategorySlice = createSlice({
  name: "Categories",
  initialState,
  reducers: {},
});

export default CategorySlice.reducer;
