export const percentage = (current = 1, final = 4) => {
  return `${Math.round((current / final) * 100)}%`;
};
