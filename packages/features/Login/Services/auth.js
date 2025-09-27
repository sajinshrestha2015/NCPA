import axios from "axios";

export const getData = (url, axiosConfig) =>
  axios
    .get(url, axiosConfig)
    .then((response) => response)
    .catch((error) => {
      throw error;
    });

export const postData = (url, params, axiosConfig) =>
  axios
    .post(url, params, axiosConfig)
    .then((response) => response)
    .catch((error) => {
      throw error;
    });

export const requestAPI = (apiName, body, axiosConfig, isPost = true) => {
  // const msgHash = _getMsgHash(jsRequest);
  // jsRequest.header.msgHash = msgHash;

  if (isPost) {
    return postData(apiName, body, axiosConfig)
      .then((response) => response)
      .then((response) => ({ data: response }))
      .catch((err) => {
        throw err;
      });
  } else {
    return getData(apiName, axiosConfig)
      .then((response) => {})
      .catch((err) => {
        // __DEV__ && console.log(err);
      });
  }
};

// const apiClient = Axios.create({
//     baseURL: 'https://vnppx-dev-api2-dya8dkbcctfmabeq.z01.azurefd.net/ppx/v1/tenants/VN',
//     // baseURL: 'https://apiuat.bidvmetlife.com.vn/ppx',
//     headers: {
//         'Access-Control-Allow-Origin': '*',
//         'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
//         'Access-Control-Allow-Headers':
//             'Origin, Content-Type, Access-Control-Allow-Headers, Authorization, X-Auth-Token',
//         'Content-Type': 'application/json',
//         crossDomain: true,
//     },
// });

// apiClient.interceptors.request.use(
//     (config) => {
//         const { token } = getInitialState('AuthStore') ?? { token: '' };

//         if (token) {
//             return {
//                 ...config,
//                 headers: {
//                     ...config.headers,
//                     Authorization: `Bearer ${token}`,
//                 },
//             };
//         } else {
//             return config;
//         }
//     },
//     (error) => Promise.reject(error),
// );

// const { get, post } = apiClient;
// export { get, post };
