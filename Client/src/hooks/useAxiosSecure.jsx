import axios from "axios";

const configuredBaseURL = import.meta.env.VITE_API_BASE_URL;
const isLocalBaseURL =
  configuredBaseURL &&
  /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$)/i.test(
    configuredBaseURL,
  );
const productionBaseURL = "https://unity-blood-859c.vercel.app/";
const developmentBaseURL = "http://localhost:5000/";
const baseURL =
  import.meta.env.PROD && isLocalBaseURL
    ? productionBaseURL
    : configuredBaseURL ||
      (import.meta.env.PROD ? productionBaseURL : developmentBaseURL);

const axiosSecure = axios.create({
  baseURL,
});

let interceptorsAdded = false;

if (!interceptorsAdded) {
  axiosSecure.interceptors.request.use(
    function (config) {
      const token = localStorage.getItem("access-token");
      if (token) {
        config.headers.authorization = `Bearer ${token}`;
      }
      return config;
    },
    function (error) {
      return Promise.reject(error);
    },
  );

  axiosSecure.interceptors.response.use(
    function (response) {
      return response;
    },
    async function (error) {
      const status = error.response?.status;

      if (!error.response) {
        console.error("Axios network/CORS error:", error);
        return Promise.reject(error);
      }

      if (status === 401 || status === 403) {
        console.warn("Unauthorized request intercepted.");
      }
      return Promise.reject(error);
    },
  );

  interceptorsAdded = true;
}

export default function useAxiosSecure() {
  return axiosSecure;
}
