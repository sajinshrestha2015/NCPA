import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import HealthyPushReminderInit from "../HealthyPushReminderInit";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";

const store = createStore(
  combineReducers({
    dashboard: (
      state = {
        response: {
          metadata: {
            last_updated: "2022",
          },
        },
        isFirstTimeAccess: false,
      }
    ) => {
      return state;
    },
  })
);
describe("Healthy Push Reminder Init test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <Provider store={store}>
        <NavigationContainer>
          <HealthyPushReminderInit navigation={{ navigate: jest.fn() }} />
        </NavigationContainer>
      </Provider>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should work BACK BTN ", () => {
    const screen = render(
      <Provider store={store}>
        <NavigationContainer>
          <HealthyPushReminderInit
            navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
          />
        </NavigationContainer>
      </Provider>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
});
