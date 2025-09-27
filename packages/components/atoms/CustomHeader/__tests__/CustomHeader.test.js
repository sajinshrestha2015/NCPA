import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import CustomHeader from "../src/CustomHeader";

describe("CustomHeader test cases", () => {
  test("should render without props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});

    render(<CustomHeader showCloseBtn={true} />);
    expect(screen.getByText("subtitle")).toBeDefined();
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    expect(console.log).toHaveBeenCalled();
  });
  test("should render with props ", () => {
    render(
      <CustomHeader
        defaultNav={true}
        title={"Text 123"}
        subTitle={"subtitle"}
        initial={1}
        final={6}
        showBackBtn={false}
        isProgressBar={true}
        headerType={"small"}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the back functions", () => {
    const functionMockOne = jest.fn();
    render(
      <CustomHeader
        title={"Text 123"}
        subTitle={"subtitle"}
        initial={1}
        final={6}
        backHandler={() => functionMockOne()}
        showBackBtn={true}
        showCloseBtn={false}
        isProgressBar={false}
        headerType={"small"}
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
        subTitle={"subtitle"}
        initial={1}
        final={6}
        closeHandler={() => functionMockTwo()}
        showBackBtn={false}
        showCloseBtn={true}
        isProgressBar={true}
        headerType={"small"}
      />
    );
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    expect(functionMockTwo.mock.calls.length).toBe(1);
  });
  describe("should simulate the validation Modal", () => {
    test(" close functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          subTitle={"subtitle"}
          initial={1}
          final={6}
          closeHandler={() => functionMockTwo()}
          showBackBtn={false}
          showCloseBtn={true}
          isProgressBar={true}
          headerType={"small"}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      expect(functionMockTwo.mock.calls.length).toBe(1);
    });
    // test(" primary btn functions", () => {
    //   const functionMockTwo = jest.fn();
    //   const screen = render(
    //     <CustomHeader
    //       title={"Text 123"}
    //       subTitle={"subtitle"}
    //       initial={1}
    //       final={6}
    //       closeHandler={() => functionMockTwo()}
    //       showBackBtn={false}
    //       showCloseBtn={true}
    //       isProgressBar={true}
    //       headerType={"small"}
    //     />
    //   );
    //   const closeBtn = screen.getByTestId("close-btn");
    //   fireEvent.press(closeBtn);
    //   const validationModalPrimaryBtn = screen.getByTestId(
    //     "validationModal-primary-btn"
    //   );
    //   fireEvent.press(validationModalPrimaryBtn);
    // });

    test(" secondary btn functions", () => {
      const functionMockTwo = jest.fn();
      const screen = render(
        <CustomHeader
          title={"Text 123"}
          subTitle={"subtitle"}
          initial={1}
          final={6}
          closeHandler={() => functionMockTwo()}
          showBackBtn={false}
          showCloseBtn={true}
          isProgressBar={true}
          headerType={"small"}
        />
      );
      const closeBtn = screen.getByTestId("close-btn");
      fireEvent.press(closeBtn);
      const validationModalSecondaryBtn = screen.getByTestId(
        "validationModal-secondary-btn"
      );
      fireEvent.press(validationModalSecondaryBtn);
    });
    // test(" custom close btn functions", () => {
    //   const functionMockTwo = jest.fn();
    //   const screen = render(
    //     <CustomHeader
    //       title={"Text 123"}
    //       subTitle={"subtitle"}
    //       initial={1}
    //       final={6}
    //       closeHandler={() => functionMockTwo()}
    //       showBackBtn={false}
    //       showCloseBtn={true}
    //       isProgressBar={true}
    //       headerType={"small"}
    //     />
    //   );
    //   const closeBtn = screen.getByTestId("close-btn");
    //   fireEvent.press(closeBtn);
    //   const customModalCloseBtn = screen.getByTestId("customModal-close-btn");
    //   fireEvent.press(customModalCloseBtn);
    // });
  });
});
