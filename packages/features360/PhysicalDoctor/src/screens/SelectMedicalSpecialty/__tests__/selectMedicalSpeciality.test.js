import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import SelectMedicalSpecialty from "../SelectMedicalSpecialty";
import { Provider as PhysicalDoctorProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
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

const store1 = createStore(
  combineReducers({
    physicalDoctor: (
      state = {
        specialMedicalResponse: {
          data: [
            {
              name: "Neurosurgeon",
              slug: "Neurosurgeon",
              description:
                "<h1>Neurosurgeon</h1><p>Neurosurgery is the highes…lize in adult or infant and child treatment. </p>",
            },
            {
              name: "Overweight and Obesity",
              slug: "Overweight-and-Obesity",
              description:
                "<h1>Overweight and Obesity</h1><p>Being overweight…stitute of the National Institutes of Health.</p>",
            },
            {
              name: "Tobacco",
              slug: "Tobacco",
              description:
                "<h1>Tobacco</h1><p>Tobacco is the single greatest …hen they have the support of their physician.</p>",
            },
          ],
          metadata: { itemCount: 3, last_updated: "20221208000003" },
        },
        prevMedicalResponse: {
          data: [
            {
              name: "Neurosurgeon",
              slug: "Neurosurgeon",
              description:
                "<h1>Neurosurgeon</h1><p>Neurosurgery is the highes…lize in adult or infant and child treatment. </p>",
            },
            {
              name: "Overweight and Obesity",
              slug: "Overweight-and-Obesity",
              description:
                "<h1>Overweight and Obesity</h1><p>Being overweight…stitute of the National Institutes of Health.</p>",
            },
            {
              name: "Tobacco",
              slug: "Tobacco",
              description:
                "<h1>Tobacco</h1><p>Tobacco is the single greatest …hen they have the support of their physician.</p>",
            },
          ],
          metadata: { itemCount: 3, last_updated: "20221208000003" },
        },
        response: {
          data: [
            {
              name: "Neurosurgeon",
              slug: "Neurosurgeon",
              description:
                "<h1>Neurosurgeon</h1><p>Neurosurgery is the highes…lize in adult or infant and child treatment. </p>",
            },
            {
              name: "Overweight and Obesity",
              slug: "Overweight-and-Obesity",
              description:
                "<h1>Overweight and Obesity</h1><p>Being overweight…stitute of the National Institutes of Health.</p>",
            },
            {
              name: "Tobacco",
              slug: "Tobacco",
              description:
                "<h1>Tobacco</h1><p>Tobacco is the single greatest …hen they have the support of their physician.</p>",
            },
          ],
          metadata: { itemCount: 3, last_updated: "20221208000003" },
        },
      }
    ) => {
      return state;
    },
  })
);
const store3 = createStore(
  combineReducers({
    physicalDoctor: (
      state = {
        specialMedicalResponse: {},
        prevMedicalResponse: {},
        response: {},
      }
    ) => {
      return state;
    },
  })
);
const store2 = createStore(
  combineReducers({
    physicalDoctor: (state = {}) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({ store = store1 }) => (
  <Provider store={store}>
    <PhysicalDoctorProvider>
      <SelectMedicalSpecialty
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
          addListener: jest.fn(),
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </PhysicalDoctorProvider>
  </Provider>
);
describe("SelectMedicalSpecialty test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(
      <Component selected={true} store={store2}></Component>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should render correctly and match snapshot", () => {
    const screen = render(
      <Component selected={true} store={store3}></Component>
    );
    expect(screen).toMatchSnapshot();
  });

  test("should work #back-btn", () => {
    const screen = render(<Component selected={true}></Component>);
    const backBtn = screen.getByTestId("back-btn");
    fireEvent.press(backBtn);
  });
  test("should work exit handler #validationModal-secondary-btn", () => {
    const screen = render(<Component></Component>);
    const closeBtn = screen.getByTestId("close-btn");
    fireEvent.press(closeBtn);

    screen.rerender(<Component></Component>);
    const validationModalSecondaryBtn = screen.getByTestId(
      "validationModal-secondary-btn"
    );
    fireEvent.press(validationModalSecondaryBtn);
  });

  //   test("should work close btn on infocard #infoCard-close", () => {
  //     const screen = render(<Component></Component>);
  //     const infoCloseBtn = screen.getByTestId("infoCard-close");
  //     fireEvent.press(infoCloseBtn);
  //   });

  test("should work close btn on nextBtn #selectMedicalSpecialty-next-btn", () => {
    const screen = render(<Component></Component>);
    const nextBtn = screen.getByTestId("selectMedicalSpecialty-next-btn");
    fireEvent.press(nextBtn);
  });

  test("should work close btn on nextBtn #selectMedicalSpecialty-next-btn after selecting medical concerns", () => {
    const screen = render(<Component></Component>);
    const accordianBtn = screen.getAllByTestId("accordianList-toggle-btn");
    fireEvent.press(accordianBtn[0]);
    const prevMedicalConcerns = screen.getAllByTestId(
      "accordianSubList-radio-btn"
    );
    fireEvent.press(prevMedicalConcerns[0]);

    screen.rerender(<Component></Component>);
    const nextBtn = screen.getByTestId("selectMedicalSpecialty-next-btn");
    fireEvent.press(nextBtn);
  });

  test("should work checkbox #accordianSubList-radio-btn", () => {
    const screen = render(<Component></Component>);

    const accordianBtn = screen.getAllByTestId("accordianList-toggle-btn");
    fireEvent.press(accordianBtn[0]);

    screen.rerender(<Component></Component>);

    const prevMedicalConcerns = screen.getAllByTestId(
      "accordianSubList-radio-btn"
    );
    fireEvent.press(prevMedicalConcerns[0]);
    screen.rerender(<Component></Component>);
    fireEvent.press(prevMedicalConcerns[0]);
    fireEvent.press(accordianBtn[0]);

    fireEvent.press(accordianBtn[1]);
    screen.rerender(<Component></Component>);
    const commonMedicalConcerns = screen.getAllByTestId(
      "accordianSubList-radio-btn"
    );
    fireEvent.press(commonMedicalConcerns[0]);
    screen.rerender(<Component></Component>);
    fireEvent.press(commonMedicalConcerns[0]);
    fireEvent.press(accordianBtn[1]);
  });

  test("should work click Text @Neurosurgeon to detail screen ", () => {
    const screen = render(<Component></Component>);

    const accordianBtn = screen.getAllByTestId("accordianList-toggle-btn");
    fireEvent.press(accordianBtn[0]);

    screen.rerender(<Component></Component>);

    // const prevMedicalConcerns = screen.getByText("Neurosurgeon");
    // fireEvent.press(prevMedicalConcerns);

    // fireEvent.press(accordianBtn[1]);
    // screen.rerender(<Component></Component>);
    // const commonMedicalConcerns = screen.getByText("Neurosurgeon");
    // fireEvent.press(commonMedicalConcerns);
  });
});
