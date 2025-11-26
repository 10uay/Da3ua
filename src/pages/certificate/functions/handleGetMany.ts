import type { Filter } from "../types/filter.type";
import type { Certificate } from "../types/certificate.type";
import axios from "axios";

export interface HandleGetManyResponse {
  items: Certificate[];
  totalItems: number;
  totalPages: number;
  message: string
}

// Fetch certificates with filters and pagination
export const handleGetMany = async (
  domain: string,
  filters: Filter,
  page: number = 1,
  limit: number = 10
): Promise<HandleGetManyResponse> => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.post(`${domain}/api/certificate/get-many`, {
      ...filters,
      page,
      limit,
    }, {
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": lang,
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (response.data.success) {
      // console.log("All certificates fetched:", response.data.Certificates);
      return response.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error: any) {
    throw new Error(error.response?.data?.message || error.message || "Get failed");
  }
};
