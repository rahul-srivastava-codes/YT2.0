import { create } from "zustand";

const useDayStore = create((set) => ({
  day: true,
  changeDay: () => set((state) => ({ day: !state.day })),
}));
export default useDayStore;
