import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { Reducer } from "../reducer";
import { getCommonHealthConcerns, myTypes } from "../adaptor";
const myPayload = { data: "data" };
const state = {
  isFetching: false,
  isError: false,
  response: {},
};
describe("options test cases", () => {
  test.each([
    [
      myTypes.GET_COMMON_HEALTH_CONCERNS.FAIL,
      {
        isFetching: false,
        isError: myPayload,
        response: {},
      },
    ],
    [
      myTypes.GET_COMMON_HEALTH_CONCERNS.SUCCESS,
      {
        isFetching: false,
        isError: false,
        response: myPayload,
      },
    ],
    [
      myTypes.GET_COMMON_HEALTH_CONCERNS.REQUEST,
      {
        isFetching: true,
        isError: false,
        response: {},
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_CONCERNS.FAIL,
      {
        isFetching: false,
        isError: myPayload,
        response: {},
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_CONCERNS.SUCCESS,
      {
        isFetching: false,
        isError: false,
        response: {},
        prevMedicalResponse: {
          data: "data",
        },
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_CONCERNS.REQUEST,
      {
        isFetching: true,
        isError: false,
        response: {},
      },
    ],
    [
      myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.FAIL,
      {
        isFetching: false,
        isError: myPayload,
        response: {},
      },
    ],
    [
      myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.SUCCESS,
      {
        isFetching: false,
        isError: false,
        response: {},
        specialMedicalResponse: {
          data: "data",
        },
      },
    ],
    [
      myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.REQUEST,
      {
        isFetching: false,
        isError: false,
        response: {},
      },
    ],
    [
      myTypes.SET_FIRST_TIME_ACCESS,
      {
        isFetching: false,
        isError: false,
        response: {},
        isFirstTimeAccess: false,
      },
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
        prevMedicalOrgResponse: myPayload,
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.FAIL,
      {
        ...state,
        isFetching: false,
        isError: myPayload,
        prevMedicalOrgResponse: [],
      },
    ],
    [
      myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    [
      myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.SUCCESS,
      {
        ...state,
        isFetching: false,
        isError: false,
        allMedicalOrgResponse: myPayload,
      },
    ],
    [
      myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL,
      {
        ...state,
        isFetching: false,
        isError: myPayload,
        allMedicalOrgResponse: [],
      },
    ],
    [myTypes.SET_PHYSICAL_DOCTOR_FORM_DATA, { ...state, formData: myPayload }],
    [myTypes.SET_DATE_INFO_CARD, { ...state, isDateInfoCardShown: false }],
    [
      myTypes.RESET_PHYSICAL_DOCTOR_FORM_DATA,
      {
        ...state,
        isDateInfoCardShown: true,
        formData: {
          patientType: "Myself",
          medicalConcern: {},
          medicalInstitution: {},
          doctor: {},
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          symptom: "",
          medicalTestFiles: [],
          preferredDate: "",
        },
      },
    ],
  ])("reducer should work for %s", (types, expected) => {
    const action = { type: types, payload: myPayload };
    expect(Reducer(state, action)).toEqual(expected);
  });

  test("should getCommonHealthConcerns", () => {
    getCommonHealthConcerns();
  });
});
