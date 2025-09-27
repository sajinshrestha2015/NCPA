import React from "react";
import renderer from 'react-test-renderer';
import { ChooseApplication } from "../src/screen/ApplicationScreen/ChooseApplication";
import { render, fireEvent, screen } from "@testing-library/react-native";


//faq navigation mock
jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");

  return {
    ...actualNav,

    useNavigation: () => ({
      navigate: jest.fn(),

      dispatch: mockedDispatch,
    }),
  };
});

const mockedDispatch = jest.fn();

describe(" ChooseApplication Component test case", () => {
  
  test("Should render chooseapplication component", () => {
    const wrapper = renderer.create(<ChooseApplication />).toJSON();
    expect(wrapper).toMatchSnapshot();
  });


  test("should navigate to Fill in Personal Details when click on Novice Applicant card", () => {
    const navigate = jest.fn();
    const navigation = { navigate };
    render(<ChooseApplication navigation={navigation} />);
    const textElement = screen.getByText("Novice Applicant");
    fireEvent.press(textElement);
    expect(navigate).toHaveBeenCalledWith("FillDetailsAgent", {
      from: "BecomeAgent",
    });
  });
});
