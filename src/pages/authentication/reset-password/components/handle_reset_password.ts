import axios from "axios";
import { validatePasswords } from "../../functions/validatePasswords";

type ResetPasswordProp = {
  domain: string,
  code: string,
  password: string
  conPassword: string
}

export const handle_reset_password = async ({ domain, code, password, conPassword }: ResetPasswordProp) => {
  const lang = localStorage.getItem('lang');
  const email = localStorage.getItem('email')

  await validatePasswords({ password, conPassword })

  return await axios
    .post(`${domain}/api/auth/reset-password`, { email, code, password }, {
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
          new Error(res.data.message || "Failed to reset password")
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
};
