import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import PatientInformation from "../PatientInformation";
import { Provider as HomeTestingProvider } from "../../../options/context";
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

const store1 = createStore(
  combineReducers({
    homeTesting: (
      state = {
        regionResponse: {
          data: [
            { name: "Kathmandu", slug: "kathmandu" },
            { name: "Lalitpur", slug: false },
          ],
        },
        formData: {
          patientType: "",
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          region: "kathmandu",
        },
      }
    ) => {
      return state;
    },
  })
);

const store2 = createStore(
  combineReducers({
    homeTesting: (
      state = {
        regionResponse: {
          data: false,
        },
        formData: {
          samePatientInfo: true,
          region: "kathmandu",
          patientType: "Others",
          patientName: "Rahul",
          patientNumber: "9866429659",
          contactEmail: "asdfasd@adsfdas.com",
          addressLine1: "fasdfasdf",
          addressLine2: "asdfasd",
          postCode: "44700",
          contactName: "asdfasdfa",
          contactNumber: "9866429659",
          insideRingroad: false,
        },
      }
    ) => {
      return state;
    },
  })
);

const store3 = createStore(
  combineReducers({
    homeTesting: (
      state = {
        regionResponse: {
          data: false,
        },
        formData: false,
      }
    ) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({ store = store1 }) => (
  <Provider store={store}>
    <HomeTestingProvider>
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
    </HomeTestingProvider>
  </Provider>
);
describe("PatientInformation test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(
      <Component selected={true} store={store3}></Component>
    );
    const dropdown = screen.getByTestId("myDropdown");
    fireEvent.press(dropdown);
    expect(screen).toMatchSnapshot();
  });
  // test("should render correctly and match snapshot", () => {
  //   const screen = render(
  //     <Component selected={true} store={store2}></Component>
  //   );
  //   expect(screen).toMatchSnapshot();
  // });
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
    screen.rerender(<Component selected={true}></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });
  test("should work same information as patient #patientInformation-sameAs-checkbox", () => {
    const screen = render(
      <Component selected={true} store={store2}></Component>
    );
    const sameAsCheckbox = screen.getByTestId(
      "patientInformation-sameAs-checkbox"
    );
    fireEvent(sameAsCheckbox, "onPress");
    screen.rerender(<Component selected={true}></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });
  test("should work radio btn #ButtonID-Myself #ButtonID-Others", () => {
    const screen = render(
      <Component selected={true} store={store2}></Component>
    );
    const radioOthersBtn = screen.getByTestId("ButtonID-Others");
    fireEvent(radioOthersBtn, "onPress");
    screen.rerender(<Component selected={true} store={store2}></Component>);
    const insideRingroad = screen.getByTestId("checkbox-inside-ringroad");
    fireEvent(insideRingroad, "onPress");

    const radioMyselfBtn = screen.getByTestId("ButtonID-Myself");
    fireEvent(radioMyselfBtn, "onPress");
  });

  test("should work btn on next with same as checkbox press #subumitBtn", () => {
    const screen = render(<Component></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });

  test("should on editing form values", () => {
    const screen = render(<Component store={store1}></Component>);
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

    const addressLineOneInput = screen.getByTestId(
      "patientInformation-addressLine1-input"
    );
    fireEvent(addressLineOneInput, "onChangeText", "test");
    fireEvent(addressLineOneInput, "onSubmitEditing");

    const addressLineTwoInput = screen.getByTestId(
      "patientInformation-addressLine2-input"
    );
    fireEvent(addressLineTwoInput, "onChangeText", "test");
    fireEvent(addressLineTwoInput, "onSubmitEditing");

    const dropdown = screen.getByTestId("myDropdown");
    fireEvent.press(dropdown);
    screen.rerender(<Component store={store1}></Component>);
    const text2 = screen.getByText("Lalitpur");
    fireEvent.press(text2);
    const postCodeInput = screen.getByTestId(
      "patientInformation-postCode-input"
    );

    fireEvent(postCodeInput, "onChangeText", "test");
    fireEvent(postCodeInput, "onSubmitEditing");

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

  test("should on editing form values", () => {
    const screen = render(<Component store={store2}></Component>);
    const nextBtn = screen.getByTestId("subumitBtn");
    fireEvent.press(nextBtn);
  });
});
