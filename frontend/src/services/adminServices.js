import api from "./api";

export const getDashboardStats = async () => {
  const response = await api.get("/admin/dashboard");
  return response.data;
};

export const getAllFarmers = async (params = {}) => {
  const response = await api.get("/admin/farmers", { params });
  return response.data;
};

export const getAllCrops = async (params = {}) => {
  const response = await api.get("/admin/crops", { params });
  return response.data;
};

export const getFarmerDetails = async (id) => {
  const response = await api.get(`/admin/farmers/${id}`);
  return response.data;
};