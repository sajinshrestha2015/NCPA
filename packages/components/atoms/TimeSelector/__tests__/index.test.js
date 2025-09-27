import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import TimeSelector from "../src/TimeSelector";
import moment from "moment";
describe("TimeSelector test cases", () => {
  test("should render without props ", () => {
    render(<TimeSelector />);
    const timeinput = screen.getByTestId("customModal-backdrop-btn");
    fireEvent(timeinput, "onBackdropPress");
    fireEvent(timeinput, "onBackButtonPress");
  });

  test("should render with props ", () => {
    render(
      <TimeSelector
        errMsg={"asdas"}
        placeHolder={""}
        title={"Date"}
        value={""}
        disabled={true}
        gap={24}
        serverTime={moment()}
        selectedDate={true}
        onTimePressed={() => {}}
      />
    );
    expect(screen.getByText("Date")).toBeDefined();
    const dateInput = screen.getByTestId("dateSelector-date-input");
    expect(dateInput).toBeDefined();
    fireEvent(dateInput, "onPress");
  });
});
