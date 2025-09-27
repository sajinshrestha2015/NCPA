import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import { InternationalDoctorOnboarding } from "..";
import { FlatList } from "react-native";
import { Provider as InternationalDoctorProvider } from "../../../options/context";
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";
const store = createStore(
  combineReducers({
    internationalDoctor: {
      prevTestResponse: {
        data: [
          {
            name: "Complete Blood Count",
            slug: "Complete-Blood-Count",
            description:
              "<h1>What is a Complete Blood Count ?</h1><p>A comp…entration of hemoglobin, and the hematocrit. </p>",
          },
          {
            name: "Prothrombin Time",
            slug: "Prothrombin-Time",
            description:
              "<h1>What is a Prothrombin Time ?</h1><p>The prothr…thrombin is a protein produced by your liver.</p>",
          },
        ],

        metadata: { itemCount: 2, last_updated: "20221208000002" },
      },
    },
    dataVersion: (
      state = {
        response: {
          features: {
            "360Health": {
              ambulance: { version: 20, isAvailable: "true" },
              "home-testing": { version: 20, isAvailable: "true" },
              region: { version: 20, isAvailable: "true" },
            },
          },
        },
      }
    ) => {
      return state;
    },
  })
);
describe("InternationalDoctorOnboarding test cases", () => {
  test("should render without props ", () => {
    render(<InternationalDoctorOnboarding />);
    expect(screen.getByText("Book Now")).toBeDefined();
  });
  // test("should render with props ", () => {
  //   render(<InternationalDoctorOnboarding />);
  //   expect(screen.getByText("Book Now")).toBeDefined();
  // });
  test("should simulate the scroll ", () => {
    render(<InternationalDoctorOnboarding />);
    const eventData = {
      nativeEvent: {
        contentOffset: {
          y: 500,
          x: 50,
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
    const btn = screen.getByTestId("onBoardingSwipeView-flatlist");
    fireEvent.scroll(btn, eventData);
  });
  test("should work booknow btn", () => {
    const functionMock = jest.fn();

    render(
      <Provider store={store}>
        <InternationalDoctorProvider>
          <InternationalDoctorOnboarding
            navigation={{ navigate: functionMock }}
          ></InternationalDoctorOnboarding>
        </InternationalDoctorProvider>
      </Provider>
    );
    const btn = screen.getByText("Book Now");
    fireEvent.press(btn);

    expect(functionMock.mock.calls.length).toBe(1);
  });
  test("should render correctly and back press", () => {
    const functionMock = jest.fn();
    const screen = render(
      <Provider store={store}>
        <InternationalDoctorProvider>
          <InternationalDoctorOnboarding
            navigation={{ navigate: functionMock }}
          ></InternationalDoctorOnboarding>
        </InternationalDoctorProvider>
      </Provider>
    );

    const nextBtn = screen.getByTestId("onBoardingSwipeView-next-btn");
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);
    const backBtn = screen.getByTestId("onBoardingSwipeView-back-btn");
    fireEvent.press(backBtn);
    fireEvent.press(backBtn);
    // fireEvent(flatlist, "onMomentumScrollEnd");
    // fireEvent.press(nextBtn);
    // fireEvent.press(backBtn);
    // fireEvent.press(nextBtn);
  });

  test("should render correctly and scroll momentum", () => {
    const functionMock = jest.fn();
    const screen = render(
      <Provider store={store}>
        <InternationalDoctorProvider>
          <InternationalDoctorOnboarding
            navigation={{ navigate: functionMock }}
          ></InternationalDoctorOnboarding>
        </InternationalDoctorProvider>
      </Provider>
    );

    const flatlist = screen.getByTestId("onBoardingSwipeView-flatlist");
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
  });

  test("should render correctly and next press", () => {
    const functionMock = jest.fn();
    const screen = render(
      <Provider store={store}>
        <InternationalDoctorProvider>
          <InternationalDoctorOnboarding
            navigation={{ navigate: functionMock }}
          ></InternationalDoctorOnboarding>
        </InternationalDoctorProvider>
      </Provider>
    );

    const nextBtn = screen.getByTestId("onBoardingSwipeView-next-btn");
    fireEvent.press(nextBtn);
    fireEvent.press(nextBtn);

    screen.rerender(
      <Provider store={store}>
        <InternationalDoctorProvider>
          <InternationalDoctorOnboarding
            navigation={{ navigate: functionMock }}
          ></InternationalDoctorOnboarding>
        </InternationalDoctorProvider>
      </Provider>
    );
    const subumitBtn = screen.getByTestId("onBoardingSwipeView-btn");
    // fireEvent(flatlist, "onMomentumScrollEnd");
    // fireEvent.press(nextBtn);
    fireEvent.press(subumitBtn);
    // fireEvent.press(nextBtn);
  });
});
