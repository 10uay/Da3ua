import axios from "axios";
import { validateIdCard } from "./validateIdCard";
import { validateUsername } from "./validateUsername";

type DetailProp = {
  domain: string
  formData: DetailsProp
}

type DetailsProp = {
  username: string,
  idCard: string
}

export const handleDetails = async ({ domain, formData }: DetailProp) => {
  const { username, idCard } = formData

  const lang = localStorage.getItem('lang');
  const resultU = validateUsername(username);
  const resultI = validateIdCard(idCard);

  if (!resultU) {
    return Promise.reject(
      new Error("Username validation error")
    );
  }
  if (!resultI) {
    return Promise.reject(
      new Error("ID card validation error")
    );
  }

  return await axios
    .post(`${domain}/api/auth/check-id`, { idCard }, {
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
          new Error(res.data.message || "Failed to check ID")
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
