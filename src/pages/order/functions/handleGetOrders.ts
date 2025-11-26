import axios from "axios";

// Fetch orders with filters and pagination
export const handleGetOrders = async (domain: string, status: string) => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.get(`${domain}/api/order/get-all/${status}`, {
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
    throw new Error(error.response?.data?.message || error.message || "Error fetching Orders");
  }
};
