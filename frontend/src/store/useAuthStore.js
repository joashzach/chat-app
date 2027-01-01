import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,

  isCheckingAuth: true,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data.data.user });
    } catch (err) {
      console.log("Error in checkAuth", err)
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async(data) => {
    set({isSigningUp: true})
    try {
      const res = await axiosInstance.post("/auth/signup", data)
      set({authUser: res.data.data.user})
      toast.success("Account created successfully")
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || "Unable to create account")
    } finally {
      set({isSigningUp: false})
    }
  },

  login: async (data) => {
    set({isLoggingIn: true});
    try {
      const res = await axiosInstance.post("/auth/login", data)
      set({authUser: res.data.data.user})
      toast.success("Logged in successfully!")
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || "Unable to log in to account")
    } finally {
      set({isLoggingIn: false})
    }
   
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout")
      set({authUser: null})
      toast.success("Logged out successfully")
    } catch (err) {
      toast.error(err.response.data.message)
    }
  }

}));
