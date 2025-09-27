import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import { HomeTestingOnboarding } from "..";
import { FlatList } from "react-native";
import { Provider as HomeTestingProvider } from "../../../options/context";
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";

describe("HomeTestingOnboarding test cases", () => {
  test("should render without props ", () => {
    // render(<HomeTestingOnboarding />);
    // expect(screen.getByText("Book Now")).toBeDefined();
  });
  // test("should render with props ", () => {
  //   render(<HomeTestingOnboarding />);
  //   expect(screen.getByText("Book Now")).toBeDefined();
  // });
  // test("should simulate the scroll ", () => {
  //   render(<HomeTestingOnboarding />);
  //   const eventData = {
  //     nativeEvent: {
  //       contentOffset: {
  //         y: 500,
  //         x: 50,
  //       },
  //       contentSize: {
  //         // Dimensions of the scrollable content
  //         height: 500,
  //         width: 100,
  //       },
  //       layoutMeasurement: {
  //         // Dimensions of the device
  //         height: 100,
  //         width: 100,
  //       },
  //     },
  //   };
  //   const btn = screen.getByTestId("onBoardingSwipeView-flatlist");
  //   fireEvent.scroll(btn, eventData);
  // });
  // test("should work booknow btn", () => {
  //   const functionMock = jest.fn();
  //   const store = createStore(
  //     combineReducers({
  //       homeTesting: {
  //         prevTestResponse: {
  //           data: [
  //             {
  //               name: "Complete Blood Count",
  //               slug: "Complete-Blood-Count",
  //               description:
  //                 "<h1>What is a Complete Blood Count ?</h1><p>A comp…entration of hemoglobin, and the hematocrit. </p>",
  //             },
  //             {
  //               name: "Prothrombin Time",
  //               slug: "Prothrombin-Time",
  //               description:
  //                 "<h1>What is a Prothrombin Time ?</h1><p>The prothr…thrombin is a protein produced by your liver.</p>",
  //             },
  //           ],

  //           metadata: { itemCount: 2, lastUpdated: "20221208000002" },
  //         },
  //       },
  //       dataVersion: (
  //         state = {
  //           response: {
  //             features: {
  //               "360Health": {
  //                 ambulance: { version: 20, isAvailable: "true" },
  //                 "home-testing": { version: 20, isAvailable: "true" },
  //                 region: { version: 20, isAvailable: "true" },
  //               },
  //             },
  //           },
  //         }
  //       ) => {
  //         return state;
  //       },
  //     })
  //   );
  //   render(
  //     <Provider store={store}>
  //       <HomeTestingProvider>
  //         <HomeTestingOnboarding
  //           navigation={{ navigate: functionMock }}
  //         ></HomeTestingOnboarding>
  //       </HomeTestingProvider>
  //     </Provider>
  //   );
  //   const btn = screen.getByText("Book Now");
  //   fireEvent.press(btn);

  //   expect(functionMock.mock.calls.length).toBe(1);
  // });
  // TODO Keinwah
  /**
   * Flatlist list scrollToIndex
   */
  // describe("Comp", () => {
  //   afterEach(() => {
  //     jest.restoreAllMocks();
  //   });
  //   test.each([
  //     ["onBoardingSwipeView-next-btn", 1] /**ScrollToIndexIssue */,
  //     // ["onBoardingSwipeView-back-btn", 0],
  //     // ["onBoardingSwipeView-btn", 1],
  //   ])("should simulate the pressable %s to be %i ", (testID, expected) => {
  //     const functionMock = jest.fn();

  //     const useRefSpy = jest.spyOn(React, "useRef").mockReturnValueOnce({
  //       current: null,
  //     });

  //     render(
  //       <HomeTestingOnboarding
  //         navigation={{ navigate: functionMock, goBack: functionMock }}
  //       />
  //     );
  //     if (expected) {
  //       const btn = screen.getByTestId(testID);
  //       expect(btn).toBeDefined();
  //       fireEvent.press(btn);
  //       expect(useRefSpy).toBeCalledWith(null);
  //     } else {
  //     }
  //   });
  // });

  /**
   * Integration tests
   */
  // test("should simulate the pressable for back after next is presed", () => {
  //   const functionMock = jest.fn();
  //   const sc = render(
  //     <HomeTestingOnboarding
  //       navigation={{ navigate: functionMock, goBack: functionMock }}
  //     />
  //   );
  //   const btn = screen.getByTestId("onBoardingSwipeView-next-btn");
  //   expect(btn).toBeDefined();
  //   fireEvent.press(btn);
  //   expect(functionMock.mock.calls.length).toBe(expected);
  // });
});
