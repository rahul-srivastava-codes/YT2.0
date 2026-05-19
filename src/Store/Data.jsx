import { create } from "zustand";

const useDataStore = create((set) => ({
  data: [],
  setdata: (video) => set((state) => ({ data: [...state.data, ...video] })),
}));

export default useDataStore;
