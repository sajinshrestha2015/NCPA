import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import DateSelector from "../src/DateSelector";
import moment from "moment";
describe("DateSelector test cases", () => {
  test("should render without props ", () => {
    // render(<DateSelector />);
  });

  // test("should render with props ", () => {
  //   render(
  //     <DateSelector
  //       errMsg={"Error message"}
  //       placeHolder={"Date"}
  //       calendarTitle={"Calendar"}
  //       onDayPress={() => {}}
  //       value={""}
  //       disabled={true}
  //       unavailability={["2023-01-05"]}
  //       currentDate={"2023-05-2 02:11:11"}
  //     />
  //   );
  //   expect(screen.getByText("Date")).toBeDefined();
  //   const calendarInput = screen.getByTestId("dateSelector-calendar-input");
  //   const dateInput = screen.getByTestId("dateSelector-date-input");
  //   expect(dateInput).toBeDefined();
  //   fireEvent(calendarInput, "onDayPress");
  //   fireEvent(calendarInput, "customMarkedDate");
  //   fireEvent(dateInput, "onPress");
  // });
});
