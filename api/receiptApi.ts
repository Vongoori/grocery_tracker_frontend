import api from "./axios";

export const uploadReceiptApi = async (imageUri) => {
  const formData = new FormData();

   formData.append("image", {
    uri: imageUri,                 // ✅ must be 'uri'
    type: "image/jpeg",            // ✅ required
    name: `receipt_${Date.now()}.jpg`, // ✅ must be 'name'
  });

  const response = await api.post("/api/ocr", formData, {
    headers: {
      Accept: "application/json",
      // ❌ Do NOT set Content-Type manually in React Native
    },
  });
  console.log("Response: " + JSON.stringify(response.data));
  return response.data;
};

export const getLatestReceiptsApi = async () => {
  const response = await api.get("/api/receipts");
  console.log("response: " + response.data);

  return response.data;
};

export const getReceiptByIdApi = async (id) => {
  const response = await api.get(`/api/receipts/${id}`);
  return response.data;
};

export const getReceiptStatus = async (id) => {
  const response = await api.get(`/api/receipts/status/${id}`);
  return response.data;
};

export const retryReceiptProcessing = async (id) => {
  const response = await api.post(`/api/receipts/retry/${id}`);
  return response.data;
};