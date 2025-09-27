import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { Reducer } from "../reducer";
import { getCommonHealthConcerns, myTypes } from "../adaptor";
const myPayload = { data: "data" };
const state = {
  isFetching: false,
  isError: false,
  response: {},
  prevTestResponse: {},
  specialMedicalResponse: {},
  isFirstTimeAccess: false,
  allMedicalInstitutionResponse: {
    data: "data",
    metadata: { itemCount: 0, last_updated: 0 },
  },
};
describe("options test cases", () => {
  test.each([
    [
      myTypes.GET_ALL_TEST_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    // [
    //   myTypes.GET_ALL_TEST_LIST.SUCCESS,
    //   {
    //     ...state,
    //     isFetching: false,
    //     isError: false,
    //     response: myPayload,
    //   },
    // ],
    // [
    //   myTypes.GET_ALL_TEST_LIST.FAIL,
    //   { ...state, isFetching: false, isError: myPayload },
    // ],
    // [
    //   myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.REQUEST,
    //   { ...state, isFetching: true, isError: false },
    // ],
    [
      myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.SUCCESS,
      {
        ...state,
        isFetching: false,
        isError: false,
        specialMedicalResponse: myPayload,
      },
    ],
    [
      myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.FAIL,
      { ...state, isFetching: false, isError: myPayload },
    ],
    [
      myTypes.GET_PREV_TEST_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    // [
    //   myTypes.GET_PREV_TEST_LIST.SUCCESS,
    //   { ...state, isFetching: false, isError: myPayload },
    // ],
    // [myTypes.GET_PREV_TEST_LIST.FAIL, { ...state, isFirstTimeAccess: false }],
    // [
    //   myTypes.SET_FIRST_TIME_ACCESS,
    //   { ...state, isFetching: true, isError: false },
    // ],
    // [
    //   myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.REQUEST,
    //   { ...state, isFetching: false, isError: myPayload },
    // ],
    // [
    //   myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.SUCCESS,
    //   { ...state, isFetching: true, isError: false },
    // ],
    [
      myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL,
      { ...state, isFetching: false, isError: myPayload },
    ],
    [
      myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    [
      myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.SUCCESS,
      {
        ...state,
        isFetching: false,
        isError: false,
        prevMedicalInstitutionResponse: myPayload,
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.FAIL,
      { ...state, isFetching: false, isError: myPayload },
    ],
    [
      myTypes.SET_MEDICAL_INSTITUTION_INFO_CARD,
      { ...state, isInfoCardShown: false },
    ],
    [myTypes.SET_VIRTUAL_DOCTOR_FORM_DATA, { ...state, formData: myPayload }],
    [myTypes.SET_DATE_INFO_CARD, { ...state, isDateInfoCardShown: false }],
    // [myTypes.RESET_VIRTUAL_DOCTOR, {}],
    // [myTypes.GET_VIRTUAL_DOCTORS_LIST.REQUEST, {}],
    // [myTypes.GET_VIRTUAL_DOCTORS_LIST.SUCCESS, {}],
    // [myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL, {}],
  ])("reducer should work for %s", (types, expected) => {
    const action = { type: types, payload: myPayload };
    expect(Reducer(state, action)).toEqual(expected);
  });
});
