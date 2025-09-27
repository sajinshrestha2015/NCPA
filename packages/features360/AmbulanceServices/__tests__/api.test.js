import React from "react";
import { Reducer, myTypes } from "../src";

describe("options test cases", () => {
  test.each([
    [
      myTypes.GET_AMBULANCE_LIST.FAIL,
      {
        isFetching: false,
        isError: { data: "data" },
        response: {},
      },
    ],
    [
      myTypes.GET_AMBULANCE_LIST.SUCCESS,
      {
        isFetching: false,
        isError: false,
        response: { data: "data" },
      },
    ],
    [
      myTypes.GET_AMBULANCE_LIST.REQUEST,
      {
        isFetching: true,
        isError: false,
        response: {},
      },
    ],
  ])("reducer should work for %s", (types, expected) => {
    const state = {
      isFetching: false,
      isError: false,
      response: {},
    };
    const action = { type: types, payload: { data: "data" } };
    expect(Reducer(state, action)).toEqual(expected);
  });
});
