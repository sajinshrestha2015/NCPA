import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import HomeTestingPaymentConfirmation from "../HomeTestingPaymentConfirmation";
import { Provider as HomeTestingProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";
// Navigation Mocks
const navigateMock = jest.fn();
const goBackMock = jest.fn();
// Route Mocks
// const selectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: true,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const unselectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: false,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const handleSelectCheckbox = jest.fn();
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
      <HomeTestingPaymentConfirmation
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
          addListener: jest.fn(),
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </HomeTestingProvider>
  </Provider>
);
describe("HomeTestingPaymentConfirmation test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });
  // test("should work #homeTestingPaymentConfirmation-done-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const homeTestingPaymentConfirmationdonebtn = screen.getByTestId(
  //     "homeTestingPaymentConfirmation-done-btn"
  //   );
  //   fireEvent.press(homeTestingPaymentConfirmationdonebtn);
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
