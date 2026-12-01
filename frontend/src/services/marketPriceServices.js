import api from "./api";

export const getFarmerMarketPrices = async () => {
  const response = await api.get("/market-prices");
  return response.data;
};