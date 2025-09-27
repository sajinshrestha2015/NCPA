import React from "react";
import { render } from "@testing-library/react-native";
import MedicineDeliveryDashboard from "../src/screens/MedicineDeliveryDashboard/MedicineDeliveryDashboard";
import { Provider } from "react-redux";

// Navigation Mocks
const navigateMock = jest.fn();
const goBackMock = jest.fn();
// Route Mocks
// const selectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: true,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const unselectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: false,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const handleSelectCheckbox = jest.fn();
// Store

// Component Initialized
const Component = ({}) => (
  <Provider>
    <MedicineDeliveryDashboard
      navigation={{
        navigate: navigateMock,
        goBack: goBackMock,
      }}
      // route={{
      //   params: {
      //   },
      // }}
    />
  </Provider>
);
describe("MedicineDeliveryDashboard test cases", () => {
  test("should render correctly and match snapshot", () => {
    // const screen = render(<Component></Component>);
    // expect(screen).toMatchSnapshot();
  });
});
