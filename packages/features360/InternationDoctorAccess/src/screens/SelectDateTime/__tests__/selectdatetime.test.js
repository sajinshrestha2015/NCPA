import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import SelectDateTime from "../SelectDateTime";
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";
import { Provider as InternationalDoctorProvider } from "../../../options/context";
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
    internationalDoctor: (
      state = {
        isDateInfoCardShown: true,
        formData: {},
      }
    ) => {
      return state;
    },
    dataVersion: (state = {}) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <InternationalDoctorProvider>
      <SelectDateTime
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
        }}
        // route={{
        //   params: {
        //     item: selected ? selectedItem : unselectedItem,
        //     handleSelectCheckbox,
        //   },
        // }}
      />
    </InternationalDoctorProvider>
  </Provider>
);
describe("SelectDateTime test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component></Component>);
    expect(screen).toMatchSnapshot();
  });
  // test("should work #back-btn", () => {
  //   const screen = render(<Component></Component>);
  //   const backBtn = screen.getByTestId("back-btn");
  //   fireEvent.press(backBtn);
  // });
  // test("should work exit handler #validationModal-secondary-btn", () => {
  //   const screen = render(<Component></Component>);
  //   const closeBtn = screen.getByTestId("close-btn");
  //   fireEvent.press(closeBtn);

  //   screen.rerender(<Component></Component>);
  //   const validationModalSecondaryBtn = screen.getByTestId(
  //     "validationModal-secondary-btn"
  //   );
  //   fireEvent.press(validationModalSecondaryBtn);
  // });

  // test("should work next btn #subumitBtn", () => {
  //   const screen = render(<Component></Component>);
  //   const dateSelectorDateInput = screen.getByTestId("dateSelector-date-input");
  //   fireEvent.press(dateSelectorDateInput);
  //   screen.rerender(<Component></Component>);

  //   const calendar = screen.getByTestId("dateSelector-calendar-input");
  //   fireEvent.press(calendar);
  //   screen.rerender(<Component></Component>);
  //   const nextBtn = screen.getByTestId("subumitBtn");
  //   fireEvent.press(nextBtn);
  //   screen.rerender(<Component></Component>);
  // });

  // test("should work close btn on infocard #infoCard-close", () => {
  //   const screen = render(<Component></Component>);
  //   const infoCloseBtn = screen.getByTestId("infoCard-close");
  //   fireEvent.press(infoCloseBtn);
  // });
  // test('should work @Unselect', () => {
  //   const screen = render(<Component></Component>);
  //   const unselectBtn = screen.getByText('Unselect');
  //   fireEvent.press(unselectBtn);
  // });
});
