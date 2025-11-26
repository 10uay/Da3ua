import axios from "axios";
import type { Follower } from "../types/Follower";

export interface HandleGetManyResponse {
  followers: Follower[];
}

// Fetch Followers with filters and pagination
export const handleGetFollowers = async (domain: string): Promise<HandleGetManyResponse> => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.get(`${domain}/api/follower/get-all`, {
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
    console.log(error.response)
    throw new Error(error.response?.data?.message || error.message || "Error loading followers");
  }
};
