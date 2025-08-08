import { axios } from '@/utils/imports'
import { validatePassword } from '../../functions/validatePassword';

type LoginProp = {
  domain: string
  email: string;
  password: string;
}

export async function handleLogin({ domain, email, password }: LoginProp) {
  const lang = localStorage.getItem('lang');

  const result: boolean = validatePassword(password);
  if (!result) {
    return Promise.reject(
      new Error("Password validation error")
    );
  }

  return await axios
    .post(`${domain}/api/auth/login`, { email, password }, {
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": lang
      },
    })
    .then(res => {
      if (res.data.success) {
        return res.data;
      } else {
        return Promise.reject(
          new Error(res.data.message || "Failed to login")
        );
      }
    })
    .catch(error => {
      if (error.response) {
        throw new Error(error.response.data.message || "Error with server");
      } else if (error.request) {
        throw new Error("There is no connection with the server");
      } else {
        throw new Error(error.message || "Unknown error");
      }
    });
}
