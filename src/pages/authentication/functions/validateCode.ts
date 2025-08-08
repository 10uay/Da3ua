export const validateCode = (code: string) => {
  const regex = /^\d{6}$/;
  return regex.test(code);
};