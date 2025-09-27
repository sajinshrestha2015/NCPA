import React from "react";
import renderer from "react-test-renderer";
import UpdateMobileNo from "../src/UpdateMobileNo";

describe("UpdateMobileNo test cases", () => {
  test("renders correctly", () => {
    const tree = renderer.create(<UpdateMobileNo />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("UpdateMobileNo - Elements Testing", () => {
    const screen = renderer.create(<UpdateMobileNo />).toJSON();
    expect(screen.type).toBe("View");
    expect(screen.children[0].type).toBe("Modal");
    expect(screen.children[0].props.visible).toBe(true);
    expect(screen.children[0].props.hardwareAccelerated).toBe(true);
    expect(screen.children[0].props.transparent).toBe(true);
    expect(screen.children[0].props.animationType).toBe("slide");
    expect(screen.children[0].children[0].props.style).toEqual([
      {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#00000099",
      },
    ]);
    expect(screen.children[0].children[0].children[0].type).toBe("View");

    // screen.children[0].children[0].children[0] - mulltipe elements
    expect(
      screen.children[0].children[0].children[0].children[0].props.style
    ).toEqual({
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 5,
      marginTop: 5,
    });
    expect(
      screen.children[0].children[0].children[0].children[0].children[0].type
    ).toBe("View");
    expect(
      screen.children[0].children[0].children[0].children[0].children[0].props
        .style
    ).toEqual({
      width: 40,
    });
    expect(
      screen.children[0].children[0].children[0].children[0].children[1].type
    ).toBe("Text");
    expect(
      screen.children[0].children[0].children[0].children[0].children[1].props
        .style
    ).toEqual({
      color: "#000",
      fontSize: 14,
      fontWeight: "bold",
      alignSelf: "center",
      justifyContent: "center",
      top: 5,
    });
    expect(
      screen.children[0].children[0].children[0].children[0].children[2].type
    ).toBe("View");
    expect(
      screen.children[0].children[0].children[0].children[0].children[2].props
        .style
    ).toEqual({
      opacity: 1,
    });
    expect(
      screen.children[0].children[0].children[0].children[0].children[2]
        .children[0].type
    ).toBe("Image");
    expect(
      screen.children[0].children[0].children[0].children[0].children[2]
        .children[0].props.style
    ).toEqual({
      width: 20,
      height: 20,
      marginLeft: 10,
      marginTop: 10,
      marginRight: 5,
    });
    expect(screen.children[0].children[0].children[0].children[1].type).toBe(
      "View"
    );
    expect(
      screen.children[0].children[0].children[0].children[1].props.style
    ).toEqual({
      borderWidth: 0.5,
      borderColor: "#d9d9d6",
      marginLeft: 12,
      marginRight: 12,
      marginTop: 15,
      marginBottom: 15,
    });

    expect(
      screen.children[0].children[0].children[0].children[2].children[0].type
    ).toBe("View");
    expect(
      screen.children[0].children[0].children[0].children[2].children[0].props
        .style
    ).toEqual([
      {
        textAlign: "left",
        width: "100%",
        height: 64,
        justifyContent: "flex-end",
      },
      { backgroundColor: "#ffffff" },
    ]);

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].props.style
    ).toEqual([
      {
        height: 42,
        borderBottomWidth: 1,
        flexDirection: "row",
        paddingHorizontal: 5,
        alignItems: "center",
      },
      { borderBottomColor: "#007abc" },
    ]);

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0].props.style
    ).toEqual([
      {
        padding: 0,
        height: 40,
        width: "100%",
        margin: 0,
        fontSize: 16,
        flex: 1,
      },
      { color: "#000000" },
    ]);

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0].type
    ).toBe("TextInput");
    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0].props.placeholder
    ).toBe("Policy Number");

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0].props.placeholderTextColor
    ).toBe("#75787b");

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0].props.keyboardType
    ).toBe("default");

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[0].type
    ).toBe("View");

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[0].children[0].type
    ).toBe("Image");

    expect(
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[0].children[0].props.style
    ).toEqual({ width: 24, height: 24 });
  });
});
