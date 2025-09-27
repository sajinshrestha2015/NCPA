import axios from "axios";
import Config from "react-native-config";
import RNSecureKeyStore, { ACCESSIBLE } from "react-native-secure-key-store";

const axiosPrivate = axios.create({});

axiosPrivate?.interceptors?.request.use(
  async (config) => {
    const accessToken = await RNSecureKeyStore.get("@Token");
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosPrivate?.interceptors?.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error?.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = await RNSecureKeyStore.get("@RefreshToken");
      const res = await axios.get(
        `${Config.API_URL}/security/refreshtoken?refresh_token=${refreshToken}`
      );
      await RNSecureKeyStore.set("@Token", res.data.access_token, {
        accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
      });
      await RNSecureKeyStore.set("@RefreshToken", res.data.refresh_token, {
        accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
      });

      axiosPrivate.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${res.data.access_token}`;
      return axiosPrivate(originalRequest);
    }
    return Promise.reject(error);
  }
);

export default axiosPrivate;
