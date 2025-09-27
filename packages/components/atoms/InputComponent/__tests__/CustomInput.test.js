import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import InputComponent from "../src/InputComponent";

describe("InputComponent test cases", () => {
  test("should render without props ", () => {
    render(<InputComponent />);
    const inputComp = screen.getByTestId("inputComponent-text-input");
    expect(inputComp).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <InputComponent
        value={""}
        setValue={() => __DEV__ && console.log("set state")}
        placeHolder={""}
        secureTextEntry={false}
        errMsg={""}
        disabled={false}
        description={""}
        keyboardType={"default"}
        dotcolor={""}
        search={false}
        isQuestion={false}
        onPressIn={false}
        onSearchIconPress={() => __DEV__ && console.log("on search icon press")}
        refField={undefined}
        focused={false}
        setFocused={() => __DEV__ && console.log("setFocused")}
        onCrossIconPressed={() => __DEV__ && console.log("onCrossIconPressed")}
      />
    );
    // expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <InputComponent
        value={""}
        setValue={() => __DEV__ && console.log("set state")}
        placeHolder={""}
        secureTextEntry={false}
        errMsg={""}
        disabled={false}
        description={""}
        keyboardType={"default"}
        dotcolor={""}
        search={false}
        isQuestion={false}
        onPressIn={false}
        onSearchIconPress={() => __DEV__ && console.log("on search icon press")}
        refField={undefined}
        focused={false}
        setFocused={() => __DEV__ && console.log("setFocused")}
        onCrossIconPressed={() => __DEV__ && console.log("onCrossIconPressed")}
      />
    );
    // const card = screen.getByText("Text 123");
    // fireEvent.press(card);
    // expect(functionMock.mock.calls.length).toBe(1);
  });
});
