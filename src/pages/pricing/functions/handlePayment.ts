import axios from "axios";


export const handlePayment = async (
  domain: string,
  price: number,
  people: number
) => {
  const lang = localStorage.getItem("lang");

  try {
    const response = await axios.post(`${domain}/api/payment/create-checkout-session`, { amount: price, people }, {
      headers: {
        "Accept-Language": lang,
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return response.data.url;
  } catch (error: any) {
    // console.log(error.response)
    throw new Error(error.response?.data?.message || error.message || "Error with payment");
  }
};
