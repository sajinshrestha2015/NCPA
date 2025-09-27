import { requestAPI } from "@metlife-one/apiclient";

const AuthSrv = {
  fetchData: (axiosConfig) =>
    requestAPI(
      "",
      {
        category: "Become an agent",
        section: "pre-requisite",
        language: "en",
      },
      axiosConfig
    ),
};

export default AuthSrv;
