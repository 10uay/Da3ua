import axios from "axios";
import { validateCode } from "./validateCode";

type CodeProps = {
  domain: string
  endpoint: string
  code: string
}

export const handle_code = async ({ domain, endpoint, code }: CodeProps) => {
  const lang = localStorage.getItem('lang');
  const resultC: boolean = validateCode(code);

  if (!resultC) {
    return Promise.reject(
      new Error("Code validation error")
    );
  }

  const email = localStorage.getItem('email')

  return await axios
    .post(`${domain}/api/auth/${endpoint}`, { email, code }, {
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
          new Error(res.data.message || "Failed to check Code")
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
