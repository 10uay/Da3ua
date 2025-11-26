import axios from "axios";

/**
 * Upload background and multiple images in a single request.
 * @param backgroundInputId ID of the background file input
 * @param imageInputIds Array of IDs for image inputs
 * @param domain API domain
 */
export async function handleUploadImages(
  // imagesInput: HTMLInputElement[] | null,
  type: string,
  domain: string
) {
  const lang = localStorage.getItem("lang");

  const inputs = [
    document.querySelector<HTMLInputElement>('#imageInput-0'),
    document.querySelector<HTMLInputElement>('#imageInput-1'),
    document.querySelector<HTMLInputElement>('#imageInput-2'),
  ];

  const formData = new FormData();
  inputs.forEach((input) => {
    if (input?.files?.length) {
      Array.from(input.files).forEach((file) => {
        formData.append("files", file);
      });
    }
  });

  if (!formData.has("files")) {
    throw new Error("No images selected for upload");
  }

  formData.append("type", "image");

  try {
    const response = await axios.post(`${domain}/api/certificate/upload?type=${type}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        "Accept-Language": lang,
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (response.data.success) {
      // console.log("All images uploaded:", response.data.urls);
      return response.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error: any) {
    throw new Error(error.response?.data?.message || error.message || "Upload failed");
  }
}
