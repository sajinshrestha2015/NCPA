import React from "react";
import { FAQ } from "../src";
import renderer from "react-test-renderer";
import { render, screen } from "@testing-library/react-native";


import Faq from "../src/screen/FAQ/Faq";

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

describe("Faq test case", () => {

  test("should render without Props", () => {
    const tree = renderer.create(<FAQ/>).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("should simulate the function", () => {
    const modelClick = jest.fn();
    render(<FAQ modelClick={modelClick} />);
    expect(screen).toBeDefined()

  });
});
