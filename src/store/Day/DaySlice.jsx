import { createSlice } from "@reduxjs/toolkit";

export const daySlice = createSlice({
  name: "day",
  initialState: {
    value: true,
  },
  reducers: {
    setDay: (state) => {
      state.value = !state.value;
    },
  },
});

export const { setDay } = daySlice.actions;

export default daySlice.reducer;
