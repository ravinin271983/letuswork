// config.ts
export const config = {
  mode: import.meta.env.VITE_APP_MODE || "demo",
  isDemo: import.meta.env.VITE_APP_MODE === "demo",
};