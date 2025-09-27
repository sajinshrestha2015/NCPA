import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import PhysicalDoctorOnboarding from "../PhysicalDoctorOnboarding";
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
    physicalDoctor: (state = {}) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <PhysicalDoctorProvider>
      <PhysicalDoctorOnboarding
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
    </PhysicalDoctorProvider>
  </Provider>
);
describe("PhysicalDoctorOnboarding test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });
  // test("should work #onBoardingSwipeView-flatlist", () => {
  //   const screen = render(<Component></Component>);
  //   const flatList = screen.getByTestId("onBoardingSwipeView-flatlist");
  //   fireEvent(flatList, "onMomentumScrollEnd");
  // });

  test("should work back btn #onBoardingSwipeView-back-btn", () => {
    const screen = render(<Component></Component>);

    let nextBtn = screen.getByTestId("onBoardingSwipeView-next-btn");
    /** Next 1st page */
    fireEvent.press(nextBtn);
    screen.rerender(<Component></Component>);

    nextBtn = screen.getByTestId("onBoardingSwipeView-next-btn");
    /** Next 2nd page */
    fireEvent.press(nextBtn);
    screen.rerender(<Component></Component>);

    let backBtn = screen.getByTestId("onBoardingSwipeView-back-btn");
    /** Back 3rd page */
    fireEvent.press(backBtn);
    screen.rerender(<Component></Component>);

    backBtn = screen.getByTestId("onBoardingSwipeView-back-btn");
    /** Back 2nd page */
    fireEvent.press(backBtn);
  });

  test("should work book now btn #onBoardingSwipeView-btn", () => {
    const screen = render(<Component></Component>);
    const infoCloseBtn = screen.getByTestId("onBoardingSwipeView-btn");
    fireEvent.press(infoCloseBtn);
  });
});
