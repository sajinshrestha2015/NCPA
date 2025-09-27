import { faqAction } from "./action";

export const FAQReducer = (state, action) => {
  switch (action.type) {
    case faqAction.fetchData.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case faqAction.fetchData.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        data: action?.params?.data,
      };
    }
    case faqAction.fetchData.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }

    default:
      return state;
  }
};
