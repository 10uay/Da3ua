import axios from "axios";
import type { ClientDocuments } from "../types/ClientDocuments";

export interface HandleGetManyResponse {
  follower: ClientDocuments;
}

// Fetch certificates with filters and pagination
export const handleGetClientDocuments = async (domain: string, email: string): Promise<HandleGetManyResponse> => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.post(`${domain}/api/follower/documents`,
      {
        email,
      },
      {
        headers: {
          "Accept-Language": lang,
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error: any) {
    console.log(error.response)
    throw new Error(error.response?.data?.message || error.message || "Error loading follower's documents");
  }
};
