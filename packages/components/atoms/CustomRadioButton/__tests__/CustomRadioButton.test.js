import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { CustomRadioButton } from "../src";

describe("CustomRadioButton test cases", () => {
  test("fireEvent Testing", () => {
    const { getByTestId } = render(
      <CustomRadioButton
        title={"How are you feeling today?"}
        RadioInfo={["happy", "sad"]}
        isSelected={false}
      />
    );
    expect(getByTestId("container")).toBeTruthy();
    expect(getByTestId("title")).toBeTruthy();
    expect(getByTestId("wrapper")).toBeTruthy();
    expect(getByTestId("err")).toBeTruthy();
  });

  test("Props and styles Testing", () => {
    const screen = render(
      <CustomRadioButton
        title={"How are you feeling today?"}
        RadioInfo={["happy", "sad"]}
      />
    ).toJSON();

    const title = screen.children[0].children[0];
    const container = screen.props.style;
    expect(title).not.toBeNull();
    expect(title).toEqual("How are you feeling today?");

    expect(container).not.toBeNull();
    expect(container).toEqual({
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    });
  });

  test("fireEvent Testing", () => {
    const { getByTestId, getByText } = render(
      <CustomRadioButton
        title={"How are you feeling today?"}
        RadioInfo={["happy", "sad"]}
      />
    );

    fireEvent.press(getByTestId("ButtonID-happy"));
    expect(getByText("happy")).toBeTruthy;
    fireEvent.press(getByTestId("ButtonID-sad"));
    expect(getByText("sad")).toBeTruthy;
  });
});
