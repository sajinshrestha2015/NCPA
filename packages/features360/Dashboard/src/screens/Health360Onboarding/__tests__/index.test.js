import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Health360Onboarding from "../Health360Onboarding";
import { Provider as DashboardProvider } from "../../../options/context";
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
    dashboard: (state = {}) => {
      return state;
    },
  })
);
const route1 = { params: { fromRoute: "learnMore" } };
const route2 = { params: { fromRoute: "learnMosre" } };
// Component Initialized
const Component = ({ route = route1 }) => (
  <Provider store={store}>
    <DashboardProvider>
      <Health360Onboarding
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
          addListener: jest.fn(),
        }}
        route={route}
      />
    </DashboardProvider>
  </Provider>
);
describe("Health360Onboarding test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });

  test("should prees next next back next done", () => {
    const screen = render(
      <Component selected={true} route={route1}></Component>
    );
    expect(screen).toMatchSnapshot();
    const nextbtn = screen.getByText("Next");

    fireEvent.press(nextbtn);
    fireEvent.press(nextbtn);
    const backBtn = screen.getByText("Back");

    fireEvent.press(backBtn);
    fireEvent.press(backBtn);

    fireEvent.press(nextbtn);
    fireEvent.press(nextbtn);
    const donebtn = screen.getByText("Begin");
    fireEvent.press(donebtn);
  });

  test("should prees next next back next done", () => {
    const screen = render(
      <Component selected={true} route={route2}></Component>
    );
    expect(screen).toMatchSnapshot();
    const nextbtn = screen.getByText("Next");

    fireEvent.press(nextbtn);
    fireEvent.press(nextbtn);
    const backBtn = screen.getByText("Back");

    fireEvent.press(backBtn);
    fireEvent.press(backBtn);

    fireEvent.press(nextbtn);
    fireEvent.press(nextbtn);
    const donebtn = screen.getByText("Begin");
    fireEvent.press(donebtn);
  });
  test("should prees header backbtn", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
    // const headerbackbtn = screen.getByTestId("headerWithGradient-back-btn");
    // fireEvent.press(headerbackbtn);
  });

  test("should prees next next back next done", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
    const flatlist = screen.getByTestId("onBoardingSwipeView-flatlist");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
  });
});
