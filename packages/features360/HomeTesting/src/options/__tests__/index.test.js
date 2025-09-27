import { Reducer } from "../reducer";
import { myTypes as dashboardTypes } from "@metlife-one/dashboard";
import { myTypes } from "../adaptor";
const state = {
  isFetching: false,
  isError: false,
  response: {},
};
const myPayload = { data: "data" };
describe("Reducer Coverage", () => {
  test.each([
    [
      dashboardTypes.SET_SUBSCRIBER_ID,
      {
        ...state,
        prevMedicalInstitutionResponse: {
          data: [],
          metadata: { itemCount: 0, last_updated: 0 },
        },
        prevTestResponse: {
          data: [],
          metadata: { itemCount: 0, last_updated: 0 },
        },
      },
    ],
    [
      myTypes.GET_ALL_TEST_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    [
      myTypes.GET_ALL_TEST_LIST.SUCCESS,
      { ...state, isFetching: false, isError: false, response: myPayload },
    ],
    [
      myTypes.GET_ALL_TEST_LIST.FAIL,
      { ...state, isFetching: false, isError: myPayload },
    ],
    [
      myTypes.GET_PREV_TEST_LIST.REQUEST,
      { ...state, isFetching: true, isError: false },
    ],
    [
      myTypes.GET_PREV_TEST_LIST.SUCCESS,
      {
        ...state,
        isFetching: false,
        isError: false,
        prevTestResponse: myPayload,
      },
    ],
    [
      myTypes.GET_PREV_TEST_LIST.FAIL,
      { ...state, isFetching: false, isError: myPayload },
    ],
    [myTypes.SET_FIRST_TIME_ACCESS, { ...state, isFirstTimeAccess: false }],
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
        allMedicalInstitutionResponse: myPayload,
      },
    ],
    [
      myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL,
      {
        ...state,
        isFetching: false,
        isError: myPayload,
        allMedicalInstitutionResponse: [],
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
        prevMedicalInstitutionResponse: myPayload,
      },
    ],
    [
      myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.FAIL,
      {
        ...state,
        isFetching: false,
        isError: myPayload,
        prevMedicalInstitutionResponse: [],
      },
    ],
    [
      myTypes.SET_MEDICAL_INSTITUTION_INFO_CARD,
      { ...state, isInfoCardShown: false },
    ],
    [myTypes.SET_HOME_TESTING_FORM_DATA, { ...state, formData: myPayload }],
    [myTypes.SET_DATE_INFO_CARD, { ...state, isDateInfoCardShown: false }],
    [
      myTypes.RESET_HOME_TESTING,
      {
        ...state,
        isInfoCardShown: true,
        isDateInfoCardShown: true,
        formData: {
          patientType: "Myself",
          medicalTestSlug: [],
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          addressLine1: "",
          addressLine2: "",
          region: "",
          postCode: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          medicalInstitutionSlug: [],

          preferredDate: "",
          testFees: 0,
          deliveryFees: 0,
          total: 0,
          TNC: true,
          insideRingroad: false,
        },
      },
    ],
    [
      myTypes.GET_REGION_LIST.REQUEST,
      {
        ...state,
        isFetching: true,
        isError: false,
      },
    ],
    [
      myTypes.GET_REGION_LIST.SUCCESS,
      {
        ...state,
        isFetching: false,
        isError: false,
        regionResponse: myPayload,
      },
    ],
    [
      myTypes.GET_REGION_LIST.FAIL,
      {
        ...state,
        isFetching: false,
        isError: myPayload,
      },
    ],
  ])("reducer should work for %s", (types, expected) => {
    const action = { type: types, payload: myPayload };
    expect(Reducer(state, action)).toEqual(expected);
  });
});
