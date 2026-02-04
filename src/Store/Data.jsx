import { create } from "zustand";

const useDataStore = create((set) => ({
  data: [],
  setdata: () => set((videos) => ({ data: [...state.data, ...videos] })),
}));

export default useDataStore;
