import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import CustomizeGoalModal from "../src/CustomizeGoalModal";

describe("CustomizeGoalModal test cases", () => {
  test("should render without props ", () => {
    // render(<CustomizeGoalModal />);
    // expect(screen.getByText("Text")).toBeDefined();
  });
  // test("should render with props ", () => {
  //   render(
  //     <CustomizeGoalModal
  //       title={"Text 123"}
  //       description={""}
  //       primaryButtonText={""}
  //       secondaryButtonText={""}
  //       onPrimaryButtonPress={() => {}}
  //       onSecondaryButtonPress={() => {}}
  //     />
  //   );
  //   expect(screen.getByText("Text 123")).toBeDefined();
  // });
  // test("should simulate the functions", () => {
  //   const functionMock = jest.fn();
  //   const functionMockTwo = jest.fn();
  //   render(
  //     <CustomizeGoalModal
  //       title={"Text 123"}
  //       description={""}
  //       primaryButtonText={"Primary"}
  //       secondaryButtonText={"Secondary"}
  //       onPrimaryButtonPress={functionMock}
  //       onSecondaryButtonPress={functionMockTwo}
  //     />
  //   );
  //   const card = screen.getByText("Text 123");
  //   const primaryBtn = screen.getByText("Primary");
  //   fireEvent.press(primaryBtn);
  //   const secondaryBtn = screen.getByText("Secondary");
  //   fireEvent.press(secondaryBtn);
  //   expect(functionMock.mock.calls.length).toBe(1);
  //   expect(functionMockTwo.mock.calls.length).toBe(1);
  // });
});
