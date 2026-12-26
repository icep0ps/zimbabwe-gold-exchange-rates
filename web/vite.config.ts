import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  // npm hoists country-flag-icons to the repo root but keeps React in web/, so
  // it has to be bundled and pointed at our copy of React.
  resolve: { dedupe: ["react", "react-dom"] },
  ssr: { noExternal: ["country-flag-icons"] },
  server: {
    host: true,
    port: 5173,
  },
});
