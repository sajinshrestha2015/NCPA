import React from "react";
import renderer from "react-test-renderer";
import { BecomeAgentOnboarding } from "../src/screen/BecomeAgentOnboarding/BecomeAgentOnboarding";
import { render, fireEvent, screen } from "@testing-library/react-native";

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

describe("BecomeAgent test case", () => {
  test("should be render without prop", () => {
    const tree = renderer.create(<BecomeAgentOnboarding />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("should simulate the functions", () => {
    const navigateMock = jest.fn();
    const navigation = { navigate: navigateMock };

    render(<BecomeAgentOnboarding navigation={navigation} />);

    const faqBtn = screen.getByText("FAQ");
    fireEvent.press(faqBtn);
    expect(navigateMock).toHaveBeenCalledTimes(0);

    const joinUsBtn = screen.getByTestId("join-us-button");
    fireEvent.press(joinUsBtn);
    expect(navigateMock).toHaveBeenCalledWith("FillDetailsAgent", {
      from: "BecomeAgent",
    });
  });
});
