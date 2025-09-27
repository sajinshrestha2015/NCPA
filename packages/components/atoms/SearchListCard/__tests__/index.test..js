import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import SearchListCard from "../src/SearchListCard";

describe("SearchListCard test cases", () => {
  test("should render without props ", () => {
    render(<SearchListCard />);
  });
  test("should render with props ", () => {
    render(<SearchListCard ambulanceName="12" title="listTitle" />);
  });
});
