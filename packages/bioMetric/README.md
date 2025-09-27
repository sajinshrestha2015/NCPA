# Request API

Remote api base<br />

## Installation

```
npm install @metlife-one/biometric
```

or

```
yarn  add  @metlife-one/custommodal


```

## Usage

```
  login: (param, axiosConfig) => requestAPI("login", param, axiosConfig, isPost),
```

### Parameter Information

| Parameter field | Datatype | Description                                                        | Sample Data                                                                                                |
| --------------- | -------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| 1st             | string   | api name                                                           | "login"                                                                                                    |
| 2nd             | object   | request body                                                       | { userName: "test", password: "1234" }                                                                     |
| 3rd             | object   | axios configuration service                                        | { baseURL: "http://10.0.2.2:9082/test", timeout: 100000, headers: { "Access-Control-Allow-Origin": "\*" }} |
| 4th             | boolean  | flag for post / get request, by defualt is true using post request | true                                                                                                       |
