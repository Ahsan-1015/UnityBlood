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

const axiosPublic = axios.create({
  baseURL,
});

export default function useAxiosPublic() {
  return axiosPublic;
}
