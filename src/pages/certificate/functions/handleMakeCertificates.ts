import axios from "axios";
import type { Certificate } from "../types/certificate.type";
import type { Recipient } from "../types/recipient.type";

// export interface HandleGetManyResponse {
//   recipients: Recipient[];
// }

// Fetch certificates with filters and pagination
export const handleMakeCertificates = async (
  domain: string,
  certId: string | undefined,
  recipients: Recipient[],
  certificate: Certificate
) => {
  const lang = localStorage.getItem("lang");

  if (!Array.isArray(recipients) || recipients.length === 0) {
    throw new Error("Recipients list cannot be empty.");
  }

  for (const [i, recipient] of recipients.entries()) {
    const email = recipient?.email;

    // ✅ Check if email exists
    if (!email) {
      throw new Error(`Recipient at index ${i} is missing an email address.`);
    }

    // ✅ Validate email format (simple + effective)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error(`Recipient at index ${i} has an invalid email address: "${email}".`);
    }
  }

  try {
    const response = await axios.post(`${domain}/api/certificate/make-certificates/${certId}`, { recipients, certificate }, {
      headers: {
        "Accept-Language": lang,
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return response.data;
    // if (response.data.success) {
    //   return response.data;
    // } else {
    //   throw new Error(response.data.message);
    // }
  } catch (error: any) {
    // console.log(error.response)
    throw new Error(error.response?.data?.message || error.message || "Error making certificates");
  }
};
