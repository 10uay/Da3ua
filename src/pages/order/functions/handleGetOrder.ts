import axios from "axios";

// Fetch order with filters and pagination
export const handleGetOrder = async (domain: string, orderId?: string) => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.get(`${domain}/api/order/get-one/${orderId}`, {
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
    throw new Error(error.response?.data?.message || error.message || "Error fetching Order");
  }
};
