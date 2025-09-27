import React from "react";
import { render, act, screen, fireEvent } from "@testing-library/react-native";
import SearchListModal from "../src/SearchListModal";

describe("SearchListModal test cases", () => {
  test("should render without props ", () => {
    render(<SearchListModal />);
    expect(screen.getByText("modalTitle")).toBeDefined();
  });
  test("should render with props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    render(
      <SearchListModal
        showModal={true}
        clickHandler={() => {
          __DEV__ && console.log("Click handler");
        }}
        showBackArrow={false}
        backHandler={() => {
          __DEV__ && console.log("backHandler handler");
        }}
        placeholder={""}
        modalTitle={"Text 123"}
        data={[{ name: "pokhara" }]}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
    // const card = screen.getByText("pokhara");
    // fireEvent.press(card);
    // expect(console.log).toHaveBeenCalled();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    const functionMockOne = jest.fn();
    render(
      <SearchListModal
        showModal={true}
        clickHandler={() => {
          functionMockOne();
        }}
        showBackArrow={true}
        backHandler={() => {
          functionMock();
        }}
        placeholder={""}
        modalTitle={"modalTitle 123"}
        data={[{ name: "pokhara" }]}
      />
    );
    const card = screen.getByText("modalTitle 123");
    const backBtn = screen.getByTestId("customModal-back-btn");
    fireEvent.press(backBtn);
    expect(functionMock.mock.calls.length).toBe(1);

    const closeBtn = screen.getByTestId("customModal-close-btn");
    fireEvent.press(closeBtn);

    expect(functionMockOne.mock.calls.length).toBe(1);

    // const searchInput = screen.getByTestId("searchListModal-search-input");
    // act(
    //   () => fireEvent(searchInput, "onChangeText", "abc") //Todo onEndEditing Test coverage
    // );
  });

  // test("should render with props ", () => {
  //   const functionMock = jest.fn();
  //   render(
  //     <SearchListModal
  //       showModal={true}
  //       clickHandler={() => {
  //         __DEV__ && console.log("Click handler");
  //       }}
  //       showBackArrow={false}
  //       backHandler={() => {
  //         __DEV__ && console.log("backHandler handler");
  //       }}
  //       placeholder={""}
  //       modalTitle={"Text 123"}
  //       data={[{ name: "pokhara" }]}
  //       onPressModalSearchListCard={() => functionMock()}
  //     />
  //   );
  //   const card = screen.getByText("pokhara");
  //   expect(card).toBeDefined();
  //   fireEvent.press(card);
  //   expect(functionMock).toHaveBeenCalled();
  // });
});
