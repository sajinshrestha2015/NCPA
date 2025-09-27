import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import DetailScreen from "../DetailScreen";
// Navigation Mocks
const navigateMock = jest.fn();
const goBackMock = jest.fn();
// Route Mocks
const selectedItem = {
  name: "Prothrombin Time",
  slug: "Prothrombin-Time",
  selected: true,
  description:
    "<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>",
};
const unselectedItem = {
  name: "Prothrombin Time",
  slug: "Prothrombin-Time",
  selected: false,
  description:
    "<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>",
};
const handleSelectCheckbox = jest.fn();
// Component Initialized
const Component = ({ selected = true, params = {} }) => (
  <DetailScreen
    navigation={{
      navigate: navigateMock,
      goBack: goBackMock,
    }}
    route={{
      params: {
        item: selected ? selectedItem : unselectedItem,
        handleSelectCheckbox,
        ...params,
      },
    }}
  />
);
describe("DetailScreen test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });
  // test("should work #back-btn", () => {
  //   const screen = render(<Component selected={true}></Component>);
  //   const backBtn = screen.getByTestId("back-btn");
  //   fireEvent.press(backBtn);
  // });
  // test("should work @Select", () => {
  //   const screen = render(<Component selected={false}></Component>);
  //   const selectBtn = screen.getByText("Select");
  //   fireEvent.press(selectBtn);
  // });
  // test("should work @Unselect", () => {
  //   const screen = render(
  //     <Component
  //       selected={true}
  //       params={{
  //         item: { slug: "a" },
  //         selectedMedicalConcern: { slug: "a" },
  //       }}
  //     ></Component>
  //   );
  //   const unselectBtn = screen.getByText("Unselect");
  //   fireEvent.press(unselectBtn);
  // });
});
