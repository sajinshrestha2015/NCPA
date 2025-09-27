import { createRequestTypes } from "@metlife-apac/react-api";

export const myTypes = Object.freeze({
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS"),
});

/**
 * @function setFirstTimeAccess An actions to support context of setFirstTimeAccess and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setFirstTimeAccess = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.SET_FIRST_TIME_ACCESS,
    });
  };
};
