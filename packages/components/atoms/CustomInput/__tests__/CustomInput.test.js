import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import CustomInput from "../src/CustomInput";
// describe is used to group mutiple functions for testing
describe("CustomInput test cases", () => {
  test("expect test case", () => {
    expect(5).toBe(5);
  });

  test("render component ", () => {
    render(
      <CustomInput
        value={"test"}
        setValue={"test"}
        placeHolder={"test"}
        secureTextEntry={"test"}
      />
    );
  });

  test("Snapshot Testing", () => {
    const cInput = render(
      <CustomInput
        value={"test"}
        setValue={"test"}
        placeHolder={"test"}
        secureTextEntry={"test"}
      />
    ).toJSON();

    expect(cInput).toMatchSnapshot();
  });

  test("Props Testing", () => {
    const props = render(
      <CustomInput
        value={"test"}
        setValue={"test"}
        placeHolder={"test"}
        secureTextEntry={"test"}
      />
    ).toJSON();
    // __DEV__ && console.log(props.children[0]);

    const cInputStyles = props.children[0].props.style;

    expect(cInputStyles).toEqual({
      padding: 10,
      borderColor: "#e8e8e8",
      borderWidth: 1,
      height: 40,
      width: "100%",
      marginVertical: 5,
    });
  });

  test("state Testing", () => {
    const props = render(
      <CustomInput
        value={"test"}
        setValue={"test"}
        placeHolder={"test"}
        secureTextEntry={"test"}
      />
    ).toJSON();

    const cInputSate = props.children[0].props.value;
    expect(cInputSate).toEqual("test");
  });
});

// to check place holder of input field
// test("PlaceholderText Testing", () => {
//   let { getByPlaceholderText } = render(<CustomInput />);
//   getByPlaceholderText(placeHolder);
// });

// npm i jest-mock-axios
