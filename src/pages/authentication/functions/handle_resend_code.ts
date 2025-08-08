import axios from "axios";

type ResendCodeProp = {
  domain: string,
  endpoint: string,
}

export const handle_resend_code = async ({ domain, endpoint }: ResendCodeProp) => {
  const lang = localStorage.getItem('lang');
  const email = localStorage.getItem('email')

  return await axios
    .post(`${domain}/api/auth/${endpoint}`, { email }, {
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
          new Error(res.data.message || "Failed to resend the code")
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
