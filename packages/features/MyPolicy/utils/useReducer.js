import React, { useReducer, createContext, useEffect } from 'react';

export const useReducerContext = ({ reducer, actions, initialState, displayName }) => {
    const Context = createContext(initialState);

    // eslint-disable-next-line react/prop-types
    const Provider = ({ children }) => {
        const [state, dispatch] = useReducer(reducer, initialState);

        // useEffect(() => persistState(displayName, state), [state]);

        const boundActions = {};
        for (const key in actions) {
            boundActions[key] = actions[key](dispatch);
        }

        return (
            <Context.Provider value={{ ...state, ...boundActions }} displayName={displayName}>
                {children}
            </Context.Provider>
        );
    };

    return { Context, Provider };
};

export const getInitialState = (storageKey) => {
    const savedState = window.localStorage.getItem(storageKey);
    try {
        if (!savedState) {
            return undefined;
        }
        return JSON.parse(savedState || '{}');
    } catch (e) {
        return savedState;
    }
};