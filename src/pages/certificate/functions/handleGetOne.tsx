import type { Certificate } from "../types/certificate.type";
import axios from "axios";

export interface HandleGetManyResponse {
  certificate: Certificate;
}

// Fetch certificates with filters and pagination
export const handleGetOne = async (
  domain: string,
  certId: string | undefined
): Promise<HandleGetManyResponse> => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.get(`${domain}/api/certificate/get-one/${certId}`, {
      headers: {
        "Accept-Language": lang,
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error: any) {
    // console.log(error.response)
    throw new Error(error.response?.data?.message || error.message || "Error loading certificate");
  }
};
