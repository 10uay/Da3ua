export const validateIdCard = (idCard: string) => {
  const regex = /^\d{9,12}$/;
  if (regex.test(idCard))
    return true;
  else
    return false
};