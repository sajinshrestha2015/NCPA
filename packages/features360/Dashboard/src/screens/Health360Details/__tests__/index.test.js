import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Health360Details from "../Health360Details";
import { Provider as DashboardProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";

import { Provider as LoginProvider } from "@metlife-one/login";
import * as AmbulanceServices from "@metlife-one/ambulanceservices/src";
import { ToastPopup } from "@metlife-one/toastpopup";
import Toast from "react-native-toast-message";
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

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <Health360Details
      navigation={{
        navigate: navigateMock,
        goBack: goBackMock,
      }}
      route={{
        params: {
          page: 1,
        },
      }}
    />
    <ToastPopup />
  </Provider>
);
describe("Health360Details test cases", () => {
  test("should render correctly and back press", () => {
    const screen = render(<Component selected={true}></Component>);
    const flatlist = screen.getByTestId("health360Details-flat-list");
    const backBtn = screen.getByTestId("health360Details-back-btn");
    const nextBtn = screen.getByTestId("health360Details-next-btn");
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent.press(nextBtn);
    fireEvent.press(backBtn);
    fireEvent.press(nextBtn);
  });
  test("should health360Details-scroll-view cover function handleMainScrollView", () => {
    const screen = render(<Component selected={true}></Component>);
    const scrollViewer = screen.getByTestId("health360Details-scroll-view");
    fireEvent(scrollViewer, "onScroll");
  });
  test("should render correctly and scroll momentum", () => {
    const screen = render(<Component selected={true}></Component>);
    const flatlist = screen.getByTestId("health360Details-flat-list");
    const backBtn = screen.getByTestId("back-btn");
    const nextBtn = screen.getByTestId("health360Details-next-btn");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    fireEvent(flatlist, "onMomentumScrollEnd");
    const eventData = {
      nativeEvent: {
        contentOffset: {
          x: 500,
          y: 0,
        },
        contentSize: {
          // Dimensions of the scrollable content
          height: 500,
          width: 100,
        },
        layoutMeasurement: {
          // Dimensions of the device
          height: 100,
          width: 100,
        },
      },
    };
    const eventData1 = {
      nativeEvent: {
        contentOffset: {
          x: -500,
          y: 0,
        },
        contentSize: {
          // Dimensions of the scrollable content
          height: 500,
          width: 100,
        },
        layoutMeasurement: {
          // Dimensions of the device
          height: 100,
          width: 100,
        },
      },
    };
    fireEvent.scroll(flatlist, eventData);
    fireEvent.scroll(flatlist, eventData1);
    fireEvent.scroll(flatlist, eventData);
    fireEvent.scroll(flatlist, eventData1);
    fireEvent.scroll(flatlist, eventData);
    fireEvent(flatlist, "onScrollEndDrag", eventData);
    fireEvent(flatlist, "onScrollEndDrag", eventData1);
    fireEvent(flatlist, "onScrollEndDrag", eventData);
    fireEvent(flatlist, "onScrollEndDrag", eventData1);
    fireEvent(flatlist, "onScrollEndDrag", eventData);
    fireEvent.press(backBtn);
  });
  test("should render correctly and next press", () => {
    const screen = render(<Component selected={true}></Component>);
    const flatlist = screen.getByTestId("health360Details-flat-list");
    const nextBtn = screen.getByTestId("health360Details-next-btn");
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);
    screen.rerender(<Component selected={true}></Component>);
    // const subumitBtn = screen.getByTestId("subumitBtn");
    // fireEvent(flatlist, "onMomentumScrollEnd");
    // fireEvent.press(nextBtn);
    // fireEvent.press(subumitBtn);
    // fireEvent.press(nextBtn);
  });
});
