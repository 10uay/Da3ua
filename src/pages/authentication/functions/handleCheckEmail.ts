import { axios } from '@/utils/imports'
import { validateEmail } from './validateEmail';

type CheckEmailProp = {
  domain: string
  email: string
  purpose: 'login' | 'signup'

}

export async function handleCheckEmail({ domain, email, purpose }: CheckEmailProp): Promise<void> {
  const lang = localStorage.getItem('lang');

  if (!validateEmail(email)) {
    return Promise.reject(new Error("Email validation error"));
  }

  return await axios
    .post(`${domain}/api/auth/check-email`, { email, purpose }, {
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
          new Error(res.data.message || "The email is not exist")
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
