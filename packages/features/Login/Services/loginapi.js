import { requestAPI } from "@metlife-one/apiclient";

const AuthSrv = {
  generateToken: (param, axiosConfig) => requestAPI("user", param, axiosConfig),
  validateToken: (param, axiosConfig) =>
    requestAPI("validateToken", param, axiosConfig),
  login: (param, axiosConfig) => requestAPI("authenticate", param, axiosConfig),
  generateOTP: (param, axiosConfig) =>
    requestAPI("generateOtp", param, axiosConfig),
  loadProfile: (param, axiosConfig) =>
    requestAPI("/user/search", param, axiosConfig),
};

export default AuthSrv;
