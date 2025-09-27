import React, { useReducer, createContext, useEffect } from "react";
import { useDispatch } from "react-redux";
export const useReducerContext = ({
  reducer,
  actions,
  initialState,
  displayName,
}) => {
  const Context = createContext(initialState);

  // eslint-disable-next-line react/prop-types
  const Provider = ({ children }) => {
    const [state] = useReducer(reducer, initialState);
    const dispatch = useDispatch();

    // useEffect(() => persistState(displayName, state), [state]);

    const boundActions = {};
    for (const key in actions) {
      if (actions[key] !== undefined) {
        boundActions[key] = actions[key](dispatch);
      }
    }

    return (
      <Context.Provider
        value={{ ...state, ...boundActions }}
        displayName={displayName}
      >
        {children}
      </Context.Provider>
    );
  };

  return { Context, Provider };
};

// export const getInitialState = (storageKey) => {
//   const savedState = window.localStorage.getItem(storageKey);
//   __DEV__ && console.log(savedState);
//   try {
//     if (!savedState) {
//       return undefined;
//     }
//     return JSON.parse(savedState || "{}");
//   } catch (e) {
//     return savedState;
//   }
// };
