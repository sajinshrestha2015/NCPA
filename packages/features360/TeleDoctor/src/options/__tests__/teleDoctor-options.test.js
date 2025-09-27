import { Reducer } from "../reducer";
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
    [
      myTypes.SET_FIRST_TIME_ACCESS,
      {
        ...state,
        isFirstTimeAccess: false,
      },
    ],
    [
      myTypes.SET_TELE_DOCTOR_FORM_DATA,
      {
        ...state,
        formData: myPayload,
      },
    ],
    [
      myTypes.SET_DATE_INFO_CARD,
      {
        ...state,
        isDateInfoCardShown: false,
      },
    ],
    // [
    //   myTypes.RESET_TELE_DOCTOR,
    //   {
    //     ...state,
    //     isDateInfoCardShown: true,
    //     formData: {
    //       patientType: "Myself",
    //       medicalConcern: {},
    //       patientName: "",
    //       patientNumber: "",
    //       contactEmail: "",
    //       contactName: "",
    //       contactNumber: "",
    //       samePatientInfo: false,
    //       relationship: "",
    //       preferredDate: "",
    //       total: 0,
    //       TNC: true,
    //     },
    //   },
    // ],
  ])("reducer should work for %s", (types, expected) => {
    const action = { type: types, payload: myPayload };
    expect(Reducer(state, action)).toEqual(expected);
  });
});
