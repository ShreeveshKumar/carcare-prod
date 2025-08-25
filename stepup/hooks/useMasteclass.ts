import api from "lib/axios";

export const createMasterclass = async (payload: any) => {
  try {
    const response = await api.post("/set-class", payload);
    return response.data.data;
  } catch (error : any) {
     throw new Error(error?.response?.data?.message || "Failed to create class");
  }
};

export const getMasterclasses = async () => {
  try {
    const response = await api.get("/get-classes");
    return response.data.data;
  } catch (error : any) {
    throw new Error(error?.response?.data?.message || "Failed to fetch classes");
  }
};

export const updateMasterclass = async (id: any, updates: any) => {
  try {
    const response = await api.put(`/messages/${id}`, updates);
    return response.data.data;
  } catch (error : any) {
    throw new Error(error?.response?.data?.message || "Failed to update class");
  }
};

export const deleteMasterclass = async (id: any) => {
  try {
    await api.delete(`/messages/${id}`);
    } catch (error : any) {
    throw new Error(error?.response?.data?.message || "Failed to delete class");
  }
};
