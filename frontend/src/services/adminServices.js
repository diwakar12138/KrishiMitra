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



export const createMarketPrice = async (data) => {
  const response = await api.post("/admin/market-prices", data);
  return response.data;
};

export const getAllMarketPrices = async () => {
  const response = await api.get("/admin/market-prices");
  return response.data;
};

export const updateMarketPrice = async (id, data) => {
  const response = await api.put(`/admin/market-prices/${id}`, data);
  return response.data;
};

export const deleteMarketPrice = async (id) => {
  const response = await api.delete(`/admin/market-prices/${id}`);
  return response.data;
};
