import React from "react";
import { useReducerContext } from "./";
import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { Provider } from "react-redux";
import { createStore, combineReducers } from "redux";
test("should work", () => {
  const reducer = {
    blank: () => {
      return { _blank: "" };
    },
  };
  const { Context, Provider: LoginProvider } = useReducerContext({
    reducer,
    actions: { login: () => {} },
    initialState: reducer,
    displayName: "reducer",
  });
  const store = createStore(combineReducers(reducer));
  render(
    <Provider store={store}>
      <LoginProvider>
        <Text>Hello</Text>
      </LoginProvider>
    </Provider>
  );
  expect(screen.getByText("Hello")).toBeDefined();
});
