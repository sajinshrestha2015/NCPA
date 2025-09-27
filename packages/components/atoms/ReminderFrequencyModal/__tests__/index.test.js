import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ReminderFrequencyModal from "../src/ReminderFrequencyModal";

describe("ReminderFrequencyModal test cases", () => {
  test("should render without props ", () => {
    const screen = render(<ReminderFrequencyModal />);
    expect(screen).toMatchSnapshot();
  });
});
