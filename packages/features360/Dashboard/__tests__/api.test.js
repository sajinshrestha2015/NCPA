import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import { Reducer, myTypes, getRegionLists } from "../src";
jest.setTimeout(5000);
const state = {
  isFetching: false,
  isError: false,
  response: {},
};
describe("options test cases", () => {
  // test("should run adaptor", async () => {
  //   const functionMockOne = jest.fn();
  //   const functionMockTwo = jest.fn();
  //   const functionMockThree = jest.fn();

  //   const payload = { data: "data" };
  //   const expected = { data: "data" };

  //   await waitFor(
  //     () => {
  //       getRegionLists(functionMockOne)(payload, {
  //         onSuccess: () => functionMockTwo(),
  //         onFailure: () => functionMockThree(),
  //       });
  //       expect(functionMockOne.mock.calls.length).toBe(2);
  //     },
  //     { timeout: 5000 }
  //   );
  // });

  test.each([
    [
      myTypes.GET_REGION_LIST.FAIL,
      {
        isFetching: false,
        isError: { data: "data" },
        response: {},
      },
    ],
    [
      myTypes.GET_REGION_LIST.SUCCESS,
      {
        isFetching: false,
        isError: false,
        response: { data: "data" },
      },
    ],
    [
      myTypes.GET_REGION_LIST.REQUEST,
      {
        isFetching: true,
        isError: false,
        response: {},
      },
    ],

    [
      myTypes.GET_REGION_LIST.REQUEST,
      {
        isFetching: true,
        isError: false,
        response: {},
      },
    ],

    [
      myTypes.SET_SUBSCRIBER_ID,
      {
        ...state,
        subscriber: {
          subscriberId: { data: "data" },
        },
        MVP1ONLY: true,
        MV2USERS: [],
      },
    ],
    [
      myTypes.SET_FIRST_TIME_ACCESS,
      {
        ...state,
        isFirstTimeAccess: false,
      },
    ],
  ])("reducer should work for %s", (types, expected) => {
    const action = { type: types, payload: { data: "data" } };
    expect(Reducer(state, action)).toEqual(expected);
  });
});
