import axios from "axios";
import type { Order } from "../types/Order.type";

// post order with filters and pagination
export const handlePostOrder = async (domain: string, order: Order) => {
  const lang = localStorage.getItem("lang");

  const { id, userId, certificateId, status, price, createdAt, updatedAt, ...newOrder } = order;

  try {
    const response = await axios.post(`${domain}/api/order/create`, newOrder,
      {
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
    throw new Error(error.response?.data?.message || error.message || "Error creating Order");
  }
};
