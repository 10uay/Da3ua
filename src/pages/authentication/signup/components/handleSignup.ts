import { axios } from '@/utils/imports'
import { validatePasswords } from '../../functions/validatePasswords';

type SignupProp = {
  domain: string
  formData: FormDataProp
}
export type FormDataProp = {
  email: string;
  password: string;
  conPassword: string;
  username: string;
  id_card: string;
}

export async function handleSignup({ domain, formData }: SignupProp) {
  const { email, password, conPassword, username, id_card } = formData
  const lang = localStorage.getItem('lang');

  await validatePasswords({ password, conPassword })

  return axios
    .post(`${domain}/api/auth/signup`, { email, password, username, id_card }, {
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
