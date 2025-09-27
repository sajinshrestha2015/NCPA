import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import PatientInformation from "../PatientInformation";
import { Provider as PhysicalDoctorProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";
import { Provider as LoginProvider } from "@metlife-one/login/Stores/login";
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

const store2 = createStore(
  combineReducers({
    physicalDoctor: (
      state = {
        formData: {
          patientType: "",
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: "",
        },
      }
    ) => {
      return state;
    },
  })
);

const store1 = createStore(
  combineReducers({
    physicalDoctor: (
      state = {
        formData: {
          region: "kathmandu",

          patientType: "Others",
          patientName: "Rahul",
          patientNumber: "9866429598",
          contactEmail: "rahulshakya@hotmail.com",
          contactName: "Samita",
          contactNumber: "9841433858",
          samePatientInfo: true,
        },
      }
    ) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({ store = store2 }) => (
  <Provider store={store}>
    <PhysicalDoctorProvider>
      <LoginProvider>
        <PatientInformation
          navigation={{
            navigate: navigateMock,
            goBack: goBackMock,
          }}
          // route={{
          //   params: {
          //   },
          // }}
        />
      </LoginProvider>
    </PhysicalDoctorProvider>
  </Provider>
);
describe("PatientInformation test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(
      <Component selected={true} store={store1}></Component>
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
  test("should work same information as patient #patientInformation-sameAs-checkbox", () => {
    const screen = render(<Component selected={true}></Component>);
    const sameAsCheckbox = screen.getByTestId(
      "patientInformation-sameAs-checkbox"
    );
    fireEvent(sameAsCheckbox, "onPress");

    fireEvent(sameAsCheckbox, "onPress");

    fireEvent(sameAsCheckbox, "onPress");
    screen.rerender(<Component selected={true}></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });
  test("should work radio btn #ButtonID-Myself #ButtonID-Others", () => {
    const screen = render(<Component selected={true}></Component>);
    const radioOthersBtn = screen.getByTestId("ButtonID-Others");
    fireEvent(radioOthersBtn, "onPress");
    const radioMyselfBtn = screen.getByTestId("ButtonID-Myself");
    fireEvent(radioMyselfBtn, "onPress");
  });

  test("should work btn on next with same as checkbox press #subumitBtn", () => {
    const screen = render(<Component></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });

  test("should on editing form values", () => {
    const screen = render(<Component></Component>);
    const patientNameInput = screen.getByTestId(
      "patientInformation-patientName-input"
    );
    fireEvent(patientNameInput, "onChangeText", "test");
    fireEvent(patientNameInput, "onSubmitEditing");
    const patientNumberInput = screen.getByTestId(
      "patientInformation-patientNumber-input"
    );
    fireEvent(patientNumberInput, "onChangeText", "test");
    fireEvent(patientNumberInput, "onSubmitEditing");
    const contactEmailInput = screen.getByTestId(
      "patientInformation-contactEmail-input"
    );
    fireEvent(contactEmailInput, "onChangeText", "test");
    fireEvent(contactEmailInput, "onSubmitEditing");
    const contactNameInput = screen.getByTestId(
      "patientInformation-contactName-input"
    );
    fireEvent(contactNameInput, "onChangeText", "test");
    fireEvent(contactNameInput, "onSubmitEditing");
    const contactNumberInput = screen.getByTestId(
      "patientInformation-contactNumber-input"
    );
    fireEvent(contactNumberInput, "onChangeText", "test");
    fireEvent(contactNumberInput, "onSubmitEditing");
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });

  test("should on editing form values", async () => {
    const screen = render(<Component store={store2}></Component>);
    const patientNameInput = screen.getByTestId(
      "patientInformation-patientName-input"
    );
    fireEvent(patientNameInput, "onChangeText", "Rahul");
    fireEvent(patientNameInput, "onSubmitEditing");
    const patientNumberInput = screen.getByTestId(
      "patientInformation-patientNumber-input"
    );
    fireEvent(patientNumberInput, "onChangeText", "9866429559");
    fireEvent(patientNumberInput, "onSubmitEditing");
    const contactEmailInput = screen.getByTestId(
      "patientInformation-contactEmail-input"
    );
    fireEvent(contactEmailInput, "onChangeText", "adfad@adfad.com");
    fireEvent(contactEmailInput, "onSubmitEditing");

    // const sameAsCheckbox = screen.getByTestId(
    //   "patientInformation-sameAs-checkbox"
    // );
    // fireEvent(sameAsCheckbox, "onPress");
    const nextBtn = screen.getByTestId("subumitBtn");
    const contactNameInput = screen.getByTestId(
      "patientInformation-contactName-input"
    );
    fireEvent(contactNameInput, "onChangeText", "asdfasdf");
    fireEvent(contactNameInput, "onSubmitEditing");
    const contactNumberInput = screen.getByTestId(
      "patientInformation-contactNumber-input"
    );
    fireEvent(contactNumberInput, "onChangeText", "9866496542");
    fireEvent(contactNumberInput, "onSubmitEditing");
    fireEvent.press(nextBtn);
  });
});
