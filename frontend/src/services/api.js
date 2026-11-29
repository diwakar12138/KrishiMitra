// import axios from "axios";
// const BASE_URL = import.meta.env.VITE_API_URL 
//   ? `${import.meta.env.VITE_API_URL}/api/v1` 
//   : "http://localhost:5000/api/v1";

// const api = axios.create({
//   baseURL: BASE_URL,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;













import axios from "axios";

const envUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const BASE_URL = envUrl
  ? `${envUrl}/api/v1`
  : "http://localhost:5000/api/v1";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;