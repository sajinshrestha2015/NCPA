import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import ConfirmDetails from "../ConfirmDetails";
import { Provider as PhysicalDoctorProvider } from "../../../options/context";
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
    physicalDoctor: (
      state = {
        formData: {
          patientName: "Rahul",
          patientNumber: "9866429659",
          contactEmail: "rahulshakya@hotmail.com",
        },
      }
    ) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <PhysicalDoctorProvider>
      <ConfirmDetails
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </PhysicalDoctorProvider>
  </Provider>
);
describe("ConfirmDetails test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });
  test("should work #back-btn", () => {
    const screen = render(<Component selected={true}></Component>);
    const backBtn = screen.getByTestId("back-btn");
    fireEvent.press(backBtn);
  });
  test("should work exit handler #validationModal-secondary-btn", () => {
    const screen = render(<Component></Component>);
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    screen.rerender(<Component></Component>);
    const validationModalSecondaryBtn = screen.getByTestId(
      "validationModal-secondary-btn"
    );
    fireEvent.press(validationModalSecondaryBtn);
  });
  test("should press terms & conditions checkbox #myCheckbox", () => {
    const screen = render(<Component></Component>);
    const termsCheckBox = screen.getByTestId("myCheckbox");
    fireEvent.press(termsCheckBox);
  });
});
