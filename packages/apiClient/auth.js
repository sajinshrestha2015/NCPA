import axios from 'axios';

export const getData = (url, axiosConfig) =>
    axios
        .get(url, axiosConfig)
        .then(response => response)
        .catch(error => {
            throw error;
        });

export const postData = (url, params, axiosConfig) =>
    axios
        .post(url, params, axiosConfig)
        .then(response => response)
        .catch(error => {
            throw error;
        });

export const requestAPI = (apiName, body, axiosConfig, isPost = true) => {
    if (isPost) {
        return postData(apiName, body, axiosConfig).then(response => response).then((response) => ({ data: response })).catch(err => { throw err; });
    } else {
        return getData(apiName, axiosConfig).then(response => response).then((response) => ({ data: response })
        ).catch(err => {
            throw err;
        });
    }
};