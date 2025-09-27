import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import CalendarView from "../src/CalendarView";
import moment from "moment";
const getDisabledDays = (month, year, days) => {
  if (true) {
    let pivot = moment().month(month).year(year).startOf("month");
    const end = moment().month(month).year(year).endOf("month");

    let dates = {};
    const disabled = { disabled: true };
    while (pivot.isBefore(end)) {
      days.forEach((day) => {
        dates[pivot.day(day).format("YYYY-MM-DD")] = disabled;
      });
      pivot.add(7, "days");
    }
    return dates;
  } else {
    return null;
  }
};
describe("CalendarView test cases", () => {
  test("should render without props ", () => {
    render(<CalendarView />);
    expect(screen.getByText("Calendar View")).toBeDefined();
  });
  test("should render with props ", () => {
    render(<CalendarView isWeekEndsDisabled={true} customMarkedDate={{}} />);
    expect(screen.getByText("Calendar View")).toBeDefined();
  });

  // test("should simulate onMonthChange ", () => {
  //   const sc = render(
  //     <CalendarView isWeekEndsDisabled={true} customMarkedDate={{}} />
  //   );
  //   const data = getDisabledDays(moment().month(), moment().year(), [
  //     "Saturday",
  //   ]);
  //   const d = sc.getByText(JSON.stringify(data));
  //   expect(d).toBeDefined();
  //   fireEvent.press(d); //TODO-RAHUL WIP
  //   sc.rerender(
  //     <CalendarView isWeekEndsDisabled={true} customMarkedDate={{}} />
  //   );

  //   // const date = {
  //   //   month: moment("20111031", "YYYYMMDD").month(),
  //   //   year: moment("20111031", "YYYYMMDD").year(),
  //   // };
  //   // const data1 = getDisabledDays(date.month, date.year, [
  //   //   "Saturday",
  //   //   "Sunday",
  //   // ]);
  //   // const e = sc.getByText(JSON.stringify(data1));
  //   // expect(e).toBeDefined();
  // });
});
