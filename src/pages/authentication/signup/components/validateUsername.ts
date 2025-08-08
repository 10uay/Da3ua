export const validateUsername = (username: string) => {
  const regex = /^[a-zA-Z0-9]{3,20}$/;
  if (regex.test(username))
    return true;
  else
    return false
};