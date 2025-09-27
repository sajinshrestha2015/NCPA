import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import DescribeSymptoms from "../Symptoms";
import { Provider as TeleDoctorProvider } from "../../../options/context";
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
    teleDoctor: (
      state = {
        formData: {
          symptom: "",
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
    <TeleDoctorProvider>
      <DescribeSymptoms
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </TeleDoctorProvider>
  </Provider>
);
describe("DescribeSymptoms test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });
  // test("should work #back-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const backBtn = screen.getByTestId("back-btn");
  //   fireEvent.press(backBtn);
  // });
  // test("should work exit handler #validationModal-secondary-btn", () => {
  //   const screen = render(<Component></Component>);
  //   const closeBtn = screen.getByTestId("close-btn");
  //   fireEvent.press(closeBtn);

  //   screen.rerender(<Component></Component>);
  //   // const validationModalSecondaryBtn = screen.getByTestId(
  //   //   "validationModal-secondary-btn"
  //   // );
  //   // fireEvent.press(validationModalSecondaryBtn);
  // });

  // test("should work secondaryBtn #validationModal-secondary-btn", () => {
  //   function makeid(length) {
  //     var result = "";
  //     var characters =
  //       "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  //     var charactersLength = characters.length;
  //     for (var i = 0; i < length; i++) {
  //       result += characters.charAt(
  //         Math.floor(Math.random() * charactersLength)
  //       );
  //     }
  //     return result;
  //   }

  //   const screen = render(<Component selected={true}></Component>);
  //   const input = screen.getByTestId("describeSymptoms-text-input");
  //   fireEvent(input, "onChangeText", makeid(1005));
  //   const nextBtn = screen.getByText("Next");

  //   fireEvent.press(nextBtn);
  //   screen.rerender(<Component selected={true}></Component>);
  // });

  // test("should work secondaryBtn #validationModal-primary-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const input = screen.getByTestId("describeSymptoms-text-input");
  //   fireEvent(input, "onChangeText", "hello");
  //   const nextBtn = screen.getByText("Next");

  //   fireEvent.press(nextBtn);
  // });

  // test("should work Skip #validationModal-primary-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const skipBtn = screen.getByText("Skip");

  //   fireEvent.press(skipBtn);
  //   screen.rerender(<Component selected={true}></Component>);

  //   // const primaryBtn = screen.getByTestId("validationModal-primary-btn");

  //   // fireEvent.press(primaryBtn);
  // });

  // test("should work Skip #customModal-close-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const skipBtn = screen.getByText("Skip");

  //   fireEvent.press(skipBtn);
  //   screen.rerender(<Component selected={true}></Component>);

  //   // const modalBackBtn = screen.getByTestId("customModal-close-btn");

  //   // fireEvent.press(modalBackBtn);
  // });

  // test("should work Skip #validationModal-secondary-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const skipBtn = screen.getByText("Skip");

  //   fireEvent.press(skipBtn);
  //   screen.rerender(<Component selected={true}></Component>);

  //   // const secondaryBtn = screen.getByTestId("validationModal-secondary-btn");

  //   // fireEvent.press(secondaryBtn);
  // });

  //   test("should work close btn on infocard #infoCard-close", () => {
  //     const screen = render(<Component></Component>);
  //     const infoCloseBtn = screen.getByTestId("infoCard-close");
  //     fireEvent.press(infoCloseBtn);
  //   });
});
