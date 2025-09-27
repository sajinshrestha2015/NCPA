import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import CustomSwitch from "../CustomSwitch";

describe("CustomSwitch test cases", () => {
  const handleToggle = jest.fn();

  test("render component ", () => {
    // const handleToggle = jest.fn();

    render(
      <CustomSwitch
        label="Enable Background App refresh"
        isOn={"true"}
        onToggle={handleToggle}
      />
    );
  });

  test("Props and styles Testing", () => {
    const screen = render(
      <CustomSwitch
        label="Enable Background App refresh"
        isOn={"true"}
        onToggle={handleToggle}
      />
    ).toJSON();
    const label = screen.children[0].props.style;
    expect(label).not.toBeNull();
    // expect(label).toEqual({
    //   marginRight: 2,
    //   fontSize: 16,
    //   fontWeight: "700",
    //   padding: 10,
    // });
  });
  test("fireEvent Testing", () => {
    const { getByTestId } = render(
      <CustomSwitch
        label="Enable Background App refresh"
        isOn={"true"}
        onToggle={handleToggle}
      />
    );
    expect(getByTestId("switchID")).toBeTruthy();
    let switchButton = getByTestId("switchID");
    fireEvent(switchButton, "props.handleToggle", { value: false });
  });

  // test("check props passed in", () => {
  //   expect(CustomSwitch.props().children.props).toEqual({
  //     onColor: "#007ABC",
  //     offColor: "#D9D9D6",
  //     label: "",
  //     onToggle: () => {},
  //     style: {},
  //     isOn: false,
  //     labelStyle: {},
  //   });
  // });
});
