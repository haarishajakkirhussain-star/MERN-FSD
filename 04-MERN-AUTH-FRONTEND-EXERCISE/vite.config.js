import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replace this placeholder with YOUR Exercise 3 Loan Management backend URL.
// Do not use the Certification Approval Management System URL.
const BACKEND = "https://YOUR-BACKEND.onrender.com";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": { target: BACKEND, changeOrigin: true }
    }
  }
});