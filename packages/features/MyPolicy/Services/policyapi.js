import { requestAPI } from "@metlife-one/apiclient";

const AuthSrv = {
  getPolicy: (param, axiosConfig) =>
    requestAPI("policies", param, axiosConfig, false),
  getPaymentHistory: (param, axiosConfig) =>
    requestAPI("history", param, axiosConfig, false)
};

export default AuthSrv;
