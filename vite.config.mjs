import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  // Change the output dir from dist to build
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 2000,
  },
  plugins: [tsconfigPaths(), react(), tagger()],
  server: {
    port: 4028,           // preferred port
    host: "0.0.0.0",
    strictPort: false,    // allows Vite to pick a free port if 4028 is busy
    allowedHosts: ['.amazonaws.com', '.builtwithrocket.new']
  }
});
