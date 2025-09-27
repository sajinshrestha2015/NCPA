import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import HomeTestingPaymentGateway from "../HomeTestingPaymentGateway";
import { Provider as HomeTestingProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";
// Navigation Mocks
const navigateMock = jest.fn();
const goBackMock = jest.fn();
// Route Mocks
const data = "https://www.google.com";
// Store

const store = createStore(
  combineReducers({
    homeTesting: (state = {}) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <HomeTestingProvider>
      <HomeTestingPaymentGateway
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
          addListener: jest.fn(),
        }}
        route={{
          params: {
            data,
          },
        }}
      />
    </HomeTestingProvider>
  </Provider>
);
describe("HomeTestingPaymentGateway test cases", () => {
  test("should render correctly and match snapshot", () => {
    // const screen = render(<Component></Component>);
    // expect(screen).toMatchSnapshot();
  });
  // test("should work #back-btn", () => {
  //   const screen = render(<Component></Component>);
  //   const backBtn = screen.getByTestId("customModal-close-btn");
  //   fireEvent.press(backBtn);
  // });
  // test("should work onNavigationChange Function when payment-failure event occurs", () => {
  //   const screen = render(<Component></Component>);
  //   const webView = screen.getByTestId("homeTestingPaymentGateway-web-view");
  //   fireEvent.press(webView);
  // });
  // test("should work onNavigationChange Function when payment-success event occurs", () => {
  //   const screen = render(<Component></Component>);
  //   const webView = screen.getByTestId("homeTestingPaymentGateway-web-view");
  //   fireEvent(webView, "onPressIn");
  // });

  //   test("should work exit handler #validationModal-secondary-btn", () => {
  //     const screen = render(<Component></Component>);
  //     const closeBtn = screen.getByTestId("close-btn");
  //     fireEvent.press(closeBtn);

  //     screen.rerender(<Component></Component>);
  //     const validationModalSecondaryBtn = screen.getByTestId(
  //       "validationModal-secondary-btn"
  //     );
  //     fireEvent.press(validationModalSecondaryBtn);
  //   });

  //   test("should work close btn on infocard #infoCard-close", () => {
  //     const screen = render(<Component></Component>);
  //     const infoCloseBtn = screen.getByTestId("infoCard-close");
  //     fireEvent.press(infoCloseBtn);
  //   });
});
