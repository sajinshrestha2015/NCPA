import React from "react";
import { render } from "@testing-library/react-native";
import PreLoader from "../src/PreLoader";

describe("PreLoader test cases", () => {
  test("should render without props ", () => {
    render(<PreLoader />);
  });
});
