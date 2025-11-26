import { axios } from '@/utils/imports'
import { validatePasswords } from '../../functions/validatePasswords';
// import { Navigate } from 'react-router-dom';

type SignupProp = {
  domain: string
  formData: FormDataProp
}
export type FormDataProp = {
  email: string;
  password: string;
  conPassword: string;
  username: string;
  idCard: string;
}

export async function handleSignup({ domain, formData }: SignupProp) {
  const { email, password, conPassword, username, idCard } = formData
  const lang = localStorage.getItem('lang');

  await validatePasswords({ password, conPassword })
    .catch(err => { throw new Error(err.message || "Password validation failed"); });

  // console.log('first')

  return await axios
    .post(`${domain}/api/auth/signup`, { email, password, username, idCard }, {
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
          new Error(res.data.message || "Failed to signup")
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
