export const encryption = (text: string): string => {
  return btoa(text);
};

export const decryption = (text: string): string => {
  return atob(text);
};
