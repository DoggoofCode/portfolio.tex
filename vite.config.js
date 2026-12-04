import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const prodFlag = mode === "prod";

  return {
    appType: "mpa",
    define: {
      __PROD_OVERRIDE__: prodFlag,
    },
    build: {
      rollupOptions: {
        input: {
          main: "index.html",
          mathcard: "mathcard/index.html",
        },
      },
    },
    server: {
      fs: {
        strict: true,
      },
    },
  };
});
