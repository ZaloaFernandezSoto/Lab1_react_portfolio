// Vite configuration: enables the React plugin (JSX transform + fast refresh).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
