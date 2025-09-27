import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AllApi, findAsyncToken } from "./";
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
test.each([
  [
    "post",
    {
      payload: { data: "abc" },
      options: {
        baseUrl: "https://example.com/",
        method: "post",
        endPoint: "/api/hello",
        bearerToken: true,
        contentType: CONTENT_TYPE.JSON,
      },
    },
  ],
  [
    "put",
    {
      payload: { data: "abc" },
      options: {
        baseUrl: "https://example.com/",
        method: "put",
        endPoint: "/api/hello",
        bearerToken: true,
        contentType: "",
      },
    },
  ],
  [
    "get",
    {
      payload: { data: "abc" },
      options: {
        baseUrl: "https://example.com/",
        method: "get",
        endPoint: "/api/hello",
        bearerToken: true,
        contentType: CONTENT_TYPE.URL_ENCODED,
      },
    },
  ],
  [
    "delete",
    {
      payload: { data: "abc" },
      options: {
        baseUrl: "https://example.com/",
        method: "delete",
        endPoint: "/api/hello",
        bearerToken: true,
        contentType: CONTENT_TYPE.URL_ENCODED,
      },
    },
  ],
])("should passed AllApi when method is %s", async (method, options) => {
  const data = await AllApi(options);
  expect(data).toBeDefined();
});

// test("should find async token", async () => {
//   expect(await findAsyncToken()).toBeDefined();
// });

test("should find async token throw an error when token not found", async () => {
  await AsyncStorage.clear();
  expect(findAsyncToken()).resolves.toThrow(/error/);
});

test("should create request types", () => {
  const result = createRequestTypes("login");
  const expected = {
    REQUEST: "login_request",
    FAIL: "login_failure",
    SUCCESS: "login_success",
  };
  expect(result).toEqual(expected);
});
