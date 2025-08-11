import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue2"
import * as path from "path"
import getCurrentTheme from "./src/tools/getCurrentTheme.js"

const STYLE_PATH = getCurrentTheme()["stylePath"]

export default defineConfig({
  plugins: [vue()],
  define: {
    "process.env": process.env, // might need to stringify for build
  },
  server: { host: true, port: 3000 },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "${STYLE_PATH}";`,
      },
    },
  },
})
