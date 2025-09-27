import React from "react";
import renderer from "react-test-renderer";
import PwdChecklist from "../src/PwdChecklist";

describe("PwdChecklist test cases", () => {
  test("renders correctly", () => {
    const tree = renderer.create(<PwdChecklist />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("PwdChecklist - Elements Testing", () => {
    const tick = require("../__tests__/tick.png");

    const pwdchecks = [
      {
        idx: "01",
        title: "Not be the same as your old password",
        fontColor: "#00ACA0",
        icon: tick,
      },
      {
        idx: "02",
        title: "Include at least 8 characters",
        fontColor: "#00ACA0",
        icon: tick,
      },
      {
        idx: "03",
        title: "Include at least 1 uppercase alphabet",
        fontColor: "#00ACA0",
        icon: tick,
      },
      {
        idx: "04",
        title: "Include at least 1 lowercase alphabet",
        fontColor: "#00ACA0",
        icon: tick,
      },
      {
        idx: "05",
        title: "Include at least 1 number or 1 special character",
        fontColor: "#00ACA0",
        icon: tick,
      },
    ];
    const screen = renderer
      .create(<PwdChecklist pwdchecks={pwdchecks} />)
      .toJSON();
    expect(screen[0].props.style).toEqual({
      flexDirection: "row",
      padding: 3,
      marginLeft: 10,
      marginTop: 3,
    });
    expect(screen[0].type).toBe("View");
    expect(screen[0].children[0].type).toBe("Image");
    expect(screen[0].children[0].props.style).toEqual({
      width: 10,
      height: 10,
      top: 5,
    });
    expect(screen[0].children[1].type).toBe("Text");
    expect(screen[0].children[1].props.style).toEqual([
      { fontSize: 14, paddingLeft: 7 },
      { color: "#00ACA0" },
    ]);
    expect(screen[0].children[1].children[0]).toBe(
      "Not be the same as your old password"
    );
    expect(screen[1].children[1].children[0]).toBe(
      "Include at least 8 characters"
    );
    expect(screen[2].children[1].children[0]).toBe(
      "Include at least 1 uppercase alphabet"
    );
    expect(screen[3].children[1].children[0]).toBe(
      "Include at least 1 lowercase alphabet"
    );
  });
});
