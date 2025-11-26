import axios from "axios";
// import type { Follower } from "../types/Follower";

// export interface HandleGetManyResponse {
//   follower: Follower;
// }

// Fetch Follower with filters and pagination
export const handleGetFollowerWithDocuments = async (domain: string, id?: string) => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.get(`${domain}/api/follower/get-one/${id}`, {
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
    throw new Error(error.response?.data?.message || error.message || "Error loading follower");
  }
};
