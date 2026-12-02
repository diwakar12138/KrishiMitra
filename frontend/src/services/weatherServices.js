
import api from "./api";

export const getCurrentWeather = async () => {
  const response = await api.get("/weather/current");
  return response.data;
};
