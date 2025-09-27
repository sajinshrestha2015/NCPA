import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Link from "../src/Link";
// describe is used to group mutiple functions for testing
describe("Link test cases", () => {
  test("expect test case", () => {
    expect(2).toBe(2);
  });

  test("render component ", () => {
    render(
      <Link
        text={"ForgotPassword"}
        onPress={() => { }}
        type="EMAIL"
        //icon={icon}
        //iconPosition="left"
      />
    );
  });

  test("Snapshot Testing", () => {
    const cInput = render(
      <Link
        text={"ForgotPassword"}
        onPress={() => { }}
        type="EMAIL"
        //icon={icon}
        //iconPosition="left"
      />
    ).toJSON();

    expect(cInput).toMatchSnapshot();
  });

});

// to check place holder of input field
// test("PlaceholderText Testing", () => {
//   let { getByPlaceholderText } = render(<CustomInput />);
//   getByPlaceholderText(placeHolder);
// });

// npm i jest-mock-axios
