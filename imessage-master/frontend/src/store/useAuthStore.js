import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import { io } from "socket.io-client";

const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : "https://chatapp-34h8.onrender.com";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  onlineUsers: [],
  socket: null,

  checkAuth: async () => {
    set({ isCheckingAuth: true });

    try {
      const res = await axiosInstance.get("/auth/check");

      set({
        authUser: res.data,
      });

      get().connectSocket(res.data);
    } catch (error) {
      console.error("Error in checkAuth:", error);
      set({
        authUser: null,
      });
    } finally {
      set({
        isCheckingAuth: false,
      });
    }
  },

  clearAuth: () => {
    set({
      authUser: null,
      isCheckingAuth: false,
      onlineUsers: [],
    });

    get().disconnectSocket();
  },

  connectSocket: (user) => {
    if (!user || get().socket?.connected) return;

    console.log("CONNECTING SOCKET FOR USER:", user._id);
    console.log("SOCKET URL:", BASE_URL);

    const socket = io(BASE_URL, {
      query: {
        userId: user._id,
      },
    });

    set({
      socket,
    });

    socket.on("connect", () => {
      console.log("SOCKET CONNECTED:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.error(
        "SOCKET CONNECTION ERROR:",
        error.message
      );
    });

    socket.on("getOnlineUsers", (userIds) => {
      console.log("MY USER ID:", user._id);
      console.log("ONLINE USER IDS:", userIds);

      set({
        onlineUsers: userIds,
      });
    });

    socket.on("disconnect", (reason) => {
      console.log("SOCKET DISCONNECTED:", reason);
    });
  },

  disconnectSocket: () => {
    const socket = get().socket;

    if (socket?.connected) {
      socket.disconnect();
    }

    set({
      socket: null,
    });
  },
}));