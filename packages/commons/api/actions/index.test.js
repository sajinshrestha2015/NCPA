import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { AllActions } from "./";
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
test.each([
  [
    "https:/api.metlife.com.np/",
    "delivery-user/login",
    { dispatch: 2, success: 1, failure: 0 },
  ],
  ["", "", { dispatch: 2, success: 0, failure: 1 }],
])(
  "should passed AllAction when endPoint is '%i'",
  async (baseUrl, endPoint, expected) => {
    const dispatchMock = jest.fn();
    const successMock = jest.fn();
    const failureMock = jest.fn();

    await AllActions(dispatchMock, {
      payload: { data: "abc" },
      options: {
        baseUrl: baseUrl,
        method: "post",
        endPoint: endPoint,
        types: createRequestTypes("test"),
        bearerToken: false,
        onSuccess: () => {
          successMock();
        },
        onFailure: () => {
          failureMock();
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });

    expect(dispatchMock.mock.calls.length).toBe(expected.dispatch);
    expect(successMock.mock.calls.length).toBe(expected.success);
    expect(failureMock.mock.calls.length).toBe(expected.failure);
  }
);
