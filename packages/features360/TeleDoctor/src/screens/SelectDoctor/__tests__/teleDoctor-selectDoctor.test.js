import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import SelectDoctor from "../SelectDoctor";
import { Provider as TeleDoctorProvider } from "../../../options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";
import axios from "axios";
import moxios from "moxios";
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

const store = createStore(
  combineReducers({
    teleDoctor: (state = {}) => {
      return state;
    },
  })
);

// Component Initialized
const Component = ({}) => (
  <Provider store={store}>
    <TeleDoctorProvider>
      <SelectDoctor
        navigation={{
          navigate: navigateMock,
          goBack: goBackMock,
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </TeleDoctorProvider>
  </Provider>
);
describe("SelectDoctor test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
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
  describe("SelectDoctor test cases", () => {
    beforeEach(() => {
      moxios.install();
    });
    afterEach(() => {
      moxios.uninstall();
    });
    // test("API Correct", async () => {
    //   moxios.stubRequest(/^(http|https):\/\//, {
    //     status: 201,
    //     response: {
    //       data: [
    //         {
    //           consultation_charge: "750",
    //           description:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           experience:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           last_consulted: 1,
    //           name: "Dr. Rahul Shakya",
    //           nmc_no: "xxx",
    //           photo:
    //             "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&f",
    //           previously_consulted: 0,
    //           qualification:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           specialities: [
    //             {
    //               title: "Physical-Activity-and-Nutrition",
    //               slug: "Physical-Activity-and-Nutrition",
    //             },
    //             {
    //               title: "Overweight-and-Obesity",
    //               slug: "Overweight-and-Obesity",
    //             },
    //             { title: "Tobacco", slug: "Tobacco" },
    //             { title: "Substance-Abuse", slug: "Substance-Abuse" },
    //             { title: "HIV/AIDS", slug: "HIV/AIDS" },
    //             { title: "Mental-Health", slug: "Mental-Health" },
    //             { title: "Injury-and-Violence", slug: "Injury-and-Violence" },
    //             {
    //               title: "Environmental-Quality",
    //               slug: "Environmental-Quality",
    //             },
    //             { title: "Immunization", slug: "Immunization" },
    //             {
    //               title: "Access-to-Health-Care",
    //               slug: "Access-to-Health-Care",
    //             },
    //           ],
    //           training:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text eve…",
    //         },
    //       ],
    //       metadata: { itemCount: 1, last_updated: "2022120800000" },
    //     },
    //   });
    //   const screen = await waitFor(() => {
    //     return render(<Component selected={true}></Component>);
    //   });
    //   const viewProfile = screen.getByText(/View/);
    //   const card = screen.getByText(/Dr. Rahul Shakya/);

    //   fireEvent.press(card); //Select
    //   fireEvent.press(card); //Unselect
    // });
    test("API INCorrect", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 201,
        response: {
          metadata: { itemCount: 1, last_updated: "2022120800000" },
        },
      });
      const screen = await waitFor(() => {
        return render(<Component selected={true}></Component>);
      });
    });
    // test("API Correct select card and next", async () => {
    //   moxios.stubRequest(/^(http|https):\/\//, {
    //     status: 201,
    //     response: {
    //       data: [
    //         {
    //           consultation_charge: "750",
    //           description:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           experience:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           last_consulted: 1,
    //           name: "Dr. Rahul Shakya",
    //           nmc_no: "xxx",
    //           photo:
    //             "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&f",
    //           previously_consulted: 0,
    //           qualification:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           specialities: [
    //             {
    //               title: "Physical-Activity-and-Nutrition",
    //               slug: "Physical-Activity-and-Nutrition",
    //             },
    //             {
    //               title: "Overweight-and-Obesity",
    //               slug: "Overweight-and-Obesity",
    //             },
    //             { title: "Tobacco", slug: "Tobacco" },
    //             { title: "Substance-Abuse", slug: "Substance-Abuse" },
    //             { title: "HIV/AIDS", slug: "HIV/AIDS" },
    //             { title: "Mental-Health", slug: "Mental-Health" },
    //             { title: "Injury-and-Violence", slug: "Injury-and-Violence" },
    //             {
    //               title: "Environmental-Quality",
    //               slug: "Environmental-Quality",
    //             },
    //             { title: "Immunization", slug: "Immunization" },
    //             {
    //               title: "Access-to-Health-Care",
    //               slug: "Access-to-Health-Care",
    //             },
    //           ],
    //           training:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text eve…",
    //         },
    //       ],
    //       metadata: { itemCount: 1, last_updated: "2022120800000" },
    //     },
    //   });
    //   const screen = await waitFor(() => {
    //     return render(<Component selected={true}></Component>);
    //   });
    //   const nextBtn = screen.getByText("Next");
    //   fireEvent.press(nextBtn);
    //   const card = screen.getByText(/Dr. Rahul Shakya/);

    //   fireEvent.press(card); //Select

    //   fireEvent.press(nextBtn);
    // });
    test("API failed", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        response: {
          data: [],
        },
      });
      const screen = render(<Component selected={true}></Component>);
      expect(screen).toMatchSnapshot();
    });

    // test("API Correct Open View Profile close modal", async () => {
    //   moxios.stubRequest(/^(http|https):\/\//, {
    //     status: 201,
    //     response: {
    //       data: [
    //         {
    //           consultation_charge: "750",
    //           description:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           experience:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           last_consulted: 1,
    //           name: "Dr. Rahul Shakya",
    //           nmc_no: "xxx",
    //           photo:
    //             "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&f",
    //           previously_consulted: 0,
    //           qualification:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           specialities: [
    //             {
    //               title: "Physical-Activity-and-Nutrition",
    //               slug: "Physical-Activity-and-Nutrition",
    //             },
    //             {
    //               title: "Overweight-and-Obesity",
    //               slug: "Overweight-and-Obesity",
    //             },
    //             { title: "Tobacco", slug: "Tobacco" },
    //             { title: "Substance-Abuse", slug: "Substance-Abuse" },
    //             { title: "HIV/AIDS", slug: "HIV/AIDS" },
    //             { title: "Mental-Health", slug: "Mental-Health" },
    //             { title: "Injury-and-Violence", slug: "Injury-and-Violence" },
    //             {
    //               title: "Environmental-Quality",
    //               slug: "Environmental-Quality",
    //             },
    //             { title: "Immunization", slug: "Immunization" },
    //             {
    //               title: "Access-to-Health-Care",
    //               slug: "Access-to-Health-Care",
    //             },
    //           ],
    //           training:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text eve…",
    //         },
    //       ],
    //       metadata: { itemCount: 1, last_updated: "2022120800000" },
    //     },
    //   });
    //   const screen = await waitFor(() => {
    //     return render(<Component selected={true}></Component>);
    //   });
    //   const viewProfile = screen.getByText(/View/);

    //   await waitFor(() => {
    //     fireEvent.press(viewProfile);
    //   });
    //   // const closeBtn = screen.getByTestId("customModal-close-btn");
    //   // fireEvent.press(closeBtn);
    // });

    // test("API Correct Open View Profile and select/unselect doc", async () => {
    //   moxios.stubRequest(/^(http|https):\/\//, {
    //     status: 201,
    //     response: {
    //       data: [
    //         {
    //           consultation_charge: "750",
    //           description:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           experience:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           last_consulted: 1,
    //           name: "Dr. Rahul Shakya",
    //           nmc_no: "xxx",
    //           photo:
    //             "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&f",
    //           previously_consulted: 0,
    //           qualification:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text </p>",
    //           specialities: [
    //             {
    //               title: "Physical-Activity-and-Nutrition",
    //               slug: "Physical-Activity-and-Nutrition",
    //             },
    //             {
    //               title: "Overweight-and-Obesity",
    //               slug: "Overweight-and-Obesity",
    //             },
    //             { title: "Tobacco", slug: "Tobacco" },
    //             { title: "Substance-Abuse", slug: "Substance-Abuse" },
    //             { title: "HIV/AIDS", slug: "HIV/AIDS" },
    //             { title: "Mental-Health", slug: "Mental-Health" },
    //             { title: "Injury-and-Violence", slug: "Injury-and-Violence" },
    //             {
    //               title: "Environmental-Quality",
    //               slug: "Environmental-Quality",
    //             },
    //             { title: "Immunization", slug: "Immunization" },
    //             {
    //               title: "Access-to-Health-Care",
    //               slug: "Access-to-Health-Care",
    //             },
    //           ],
    //           training:
    //             "<p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text eve…",
    //         },
    //       ],
    //       metadata: { itemCount: 1, last_updated: "2022120800000" },
    //     },
    //   });
    //   const screen = await waitFor(() => {
    //     return render(<Component selected={true}></Component>);
    //   });
    //   const viewProfile = screen.getByText(/View/);

    //   await waitFor(() => {
    //     fireEvent.press(viewProfile);
    //   });
    //   const selectBtn = screen.getByText("Select");
    //   fireEvent.press(selectBtn); //Select
    //   await waitFor(() => {
    //     fireEvent.press(viewProfile);
    //   });
    //   // const unselectBtn = screen.getByText("UnSelect");
    //   // fireEvent.press(unselectBtn); //Unselect
    // });
  });

  //   test("should work close btn on infocard #infoCard-close", () => {
  //     const screen = render(<Component></Component>);
  //     const infoCloseBtn = screen.getByTestId("infoCard-close");
  //     fireEvent.press(infoCloseBtn);
  //   });
});
