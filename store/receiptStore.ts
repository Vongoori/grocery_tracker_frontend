import { create } from "zustand";
import {
  uploadReceiptApi,
  getLatestReceiptsApi,
  getReceiptByIdApi,
} from "../api/receiptApi";

export const useReceiptStore = create((set) => ({
  receipts: [],
  currentReceipt: null,
  loading: false,

  fetchReceipts: async () => {
    set({ loading: true });

    try {
      const data = await getLatestReceiptsApi();

      set({
        receipts: data,
        loading: false,
      });
    } catch (error) {
      console.log("fetchReceipts error", error);
      set({ loading: false });
    }
  },

  fetchReceiptById: async (id) => {
    set({ loading: true });

    try {
      const data = await getReceiptByIdApi(id);
      console.log(data);
      set({
        currentReceipt: data,
        loading: false,
      });
    } catch (error) {
      console.log("fetchReceiptById error", error);
      set({ loading: false });
    }
  },

  

  uploadReceipt: async (uri) => {
    try {
      console.log("uploaded image uri: " + uri);
      const data = await uploadReceiptApi(uri);
      console.log("Upload Response:  " + data);
      // set((state) => ({
      //   receipts: [data, ...state.receipts],
      // }));
    } catch (error) {
      console.log("uploadReceipt error", error);
    }
  },
}));