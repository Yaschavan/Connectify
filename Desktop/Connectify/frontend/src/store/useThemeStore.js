// zustand library
import { create } from "zustand";

export const useThemeStore = create((set) => ({
    // By refresh the screen we will see coffee
    // If user has select the theme after refreshh show that
  theme: localStorage.getItem("connectify-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("connectify-theme", theme);
    set({ theme });
  },
}));