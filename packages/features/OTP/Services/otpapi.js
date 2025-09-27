import { requestAPI } from "@metlife-one/apiclient";

const AuthSrv = {
  verifyOTP: (param, axiosConfig) =>
    requestAPI("verifyotp", param, axiosConfig),
  resendOTP: (param, axiosConfig) =>
    requestAPI("generateOtp", param, axiosConfig)
};

export default AuthSrv;
