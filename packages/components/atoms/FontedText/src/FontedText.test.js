import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { FontedText } from "./index";

import * as assets from "@metlife-one/assets";

describe("FontedText test cases", () => {
  test("should render without props ", () => {
    render(<FontedText />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <FontedText
        text={"Text1"}
        fontFamily={assets.fontFamily.MetLifeCircular.Normal}
        fontSize={12}
        color={assets.darkestgray}
        customTextStyle={{}}
        // onTextPress={() => __DEV__ && console.log("onTextPress")}
        numberOfLines={2}
      />
    );
    expect(screen.getByText("Text1")).toBeDefined();
  });
  // test("should simulate the functions", () => {
  //   const functionMock = jest.fn();
  //   render(
  //     <FontedText
  //       text={"Text1"}
  //       fontFamily={assets.fontFamily.MetLifeCircular.Normal}
  //       fontSize={12}
  //       color={assets.darkestgray}
  //       customTextStyle={{}}
  //       onTextPress={() => functionMock()}
  //       numberOfLines={2}
  //     />
  //   );
  //   const card = screen.getByText("Text1");
  //   fireEvent.press(card);
  //   expect(functionMock.mock.calls.length).toBe(1);
  // });
});
