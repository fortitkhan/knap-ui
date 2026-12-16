// Сборка npm-пакета @knap/ui: ESM + CSS-тема. React и зависимости не вшиваются.
import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import pkg from "./package.json" with { type: "json" }

const external = [...Object.keys(pkg.peerDependencies ?? {}), ...Object.keys(pkg.dependencies ?? {})]

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" },
    rollupOptions: {
      external: (id) => external.some((d) => id === d || id.startsWith(d + "/")) || id.startsWith("react/"),
      output: { preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
    },
  },
})
