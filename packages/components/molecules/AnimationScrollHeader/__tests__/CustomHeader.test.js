import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import CustomHeader from "../src/AnimationScrollHeader";
import { Animated } from "react-native";

describe("CustomHeader test cases", () => {
  test("should render without props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});

    render(
      <CustomHeader
        scrolling={{
          interpolate: () => {
            return new Animated.Value(0);
          },
        }}
        showCloseBtn={true}
        isProgressBar={true}
      />
    );
    expect(screen.getByText("subtitle")).toBeDefined();
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    expect(console.log).toHaveBeenCalled();
  });
  test("should render with props ", () => {
    render(
      <CustomHeader
        title="Text 123"
        backHandler={() => {}}
        onRetryPress={() => {}}
        onCloseInternetPress={() => {}}
        scrolling={{
          interpolate: () => {
            return new Animated.Value(0);
          },
        }}
        numberOfLines={10}
        alignTextOnScroll={() => {}}
        currentLine={1}
      />
    );
    // expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the back functions", () => {
    const functionMockOne = jest.fn();
    render(
      <CustomHeader
        title={"Text 123"}
        backHandler={functionMockOne}
        onRetryPress={() => {}}
        onCloseInternetPress={() => {}}
        scrolling={{
          interpolate: () => {
            return new Animated.Value(0);
          },
        }}
        numberOfLines={10}
        alignTextOnScroll={() => {}}
        currentLine={1}
        showBackBtn={true}
      />
    );
    const backBtn = screen.getByTestId("back-btn");
    fireEvent.press(backBtn);
    expect(functionMockOne.mock.calls.length).toBe(1);
  });
  test("should simulate the close functions", () => {
    const functionMockTwo = jest.fn();
    render(
      <CustomHeader
        title={"Text 123"}
        backHandler={() => {}}
        onRetryPress={() => {}}
        onCloseInternetPress={() => {}}
        scrolling={{
          interpolate: () => {
            return new Animated.Value(0);
          },
        }}
        numberOfLines={10}
        alignTextOnScroll={() => {}}
        currentLine={1}
        showCloseBtn={true}
        isProgressBar={true}
      />
    );
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    // expect(functionMockTwo.mock.calls.length).toBe(1);
  });
  describe("should simulate the validation Modal", () => {
    test(" close functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          backHandler={() => {}}
          onRetryPress={() => {}}
          onCloseInternetPress={() => {}}
          scrolling={{
            interpolate: () => {
              return new Animated.Value(0);
            },
          }}
          numberOfLines={10}
          alignTextOnScroll={() => {}}
          currentLine={1}
          showCloseBtn={true}
          isProgressBar={true}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      // expect(functionMockTwo.mock.calls.length).toBe(1);
    });
    test(" primary btn functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          backHandler={() => {}}
          onRetryPress={() => {}}
          onCloseInternetPress={() => {}}
          scrolling={{
            interpolate: () => {
              return new Animated.Value(0);
            },
          }}
          numberOfLines={10}
          alignTextOnScroll={() => {}}
          currentLine={1}
          showCloseBtn={true}
          isProgressBar={true}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      // const validationModalPrimaryBtn = screen.getByTestId(
      //   "validationModal-primary-btn"
      // );
      // fireEvent.press(validationModalPrimaryBtn);
    });

    test(" secondary btn functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          backHandler={() => {}}
          onRetryPress={() => {}}
          onCloseInternetPress={() => {}}
          scrolling={{
            interpolate: () => {
              return new Animated.Value(0);
            },
          }}
          numberOfLines={10}
          alignTextOnScroll={() => {}}
          currentLine={1}
          showCloseBtn={true}
          isProgressBar={true}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      const validationModalSecondaryBtn = screen.getByTestId(
        "validationModal-secondary-btn"
      );
      fireEvent.press(validationModalSecondaryBtn);
    });
    test(" custom close btn functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          backHandler={() => {}}
          onRetryPress={() => {}}
          onCloseInternetPress={() => {}}
          scrolling={{
            interpolate: () => {
              return new Animated.Value(0);
            },
          }}
          numberOfLines={10}
          alignTextOnScroll={() => {}}
          currentLine={1}
          showCloseBtn={true}
          isProgressBar={true}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      // const customModalCloseBtn = screen.getByTestId("customModal-close-btn");
      // fireEvent.press(customModalCloseBtn);
    });
  });
});
