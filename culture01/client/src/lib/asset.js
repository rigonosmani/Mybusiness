// Rrugët e skedarëve publikë (/images, /map) duke respektuar `base` të Vite (demo: './').
export const asset = (path) => {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};
