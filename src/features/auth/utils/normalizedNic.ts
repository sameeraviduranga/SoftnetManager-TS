export const normalizedNic = (nic: unknown): string => {
  return String(nic ?? '')
    .trim()
    .toUpperCase();
};
