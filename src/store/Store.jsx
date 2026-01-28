import { configureStore } from "@reduxjs/toolkit";
import dayReducer from "./Day/DaySlice.jsx";

export default configureStore({
  reducer: { day: dayReducer },
});
