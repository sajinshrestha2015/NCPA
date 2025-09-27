import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import {
  AboutMetLifeDetails,
  ContactDetails,
} from "../src/screens/AboutMetLifeDetails";
import { metlifeGlobal } from "../src/assets";

const testData = {
  title: "Lorem Ipsum",
  description: `lorem ipsum dolor sit amet.lorem ipsum dolor sit amet.`,
  image: metlifeGlobal,
};

let defaultProps = {
  route: {
    params: {
      data: {
        title: "Header Title",
      },
    },
  },
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
};
describe("AboutMetLifeDetails test cases", () => {
  
  test("should render without props", () => {
    render(<AboutMetLifeDetails {...defaultProps} />);
    expect(screen.getAllByText("Header Title").length > 0).toBeTruthy();
  });

  test("should render with props", () => {
    let newProps = {
      ...defaultProps,
      route: {
        params: {
          data: testData,
        },
      },
    };
    render(<AboutMetLifeDetails {...newProps} />);
    expect(screen.getAllByText("Lorem Ipsum").length > 0).toBeTruthy();
  });

  test("should show metlife global link", async () => {
    let newProps = {
      ...defaultProps,
      route: {
        params: {
          data: { ...testData, title: "MetLife Global" },
        },
      },
    };
    const mockFunc = jest.fn();
    render(<AboutMetLifeDetails {...newProps} />);
    expect(screen.getAllByText("MetLife Global")).toBeDefined();
  });
  
  test("should show metlife nepal container", async () => {
    let newProps = {
      ...defaultProps,
      route: {
        params: {
          data: { ...testData, title: "MetLife Nepal" },
        },
      },
    };
    const mockFunc = jest.fn();
    render(<AboutMetLifeDetails {...newProps} />);
    expect(screen.getByText("Contact Us")).toBeDefined();
  });

  test("(Contact Details) should render with props", () => {
    render(
      <ContactDetails
        title="Something"
        email="something@example.com"
        tel="1234444555"
      />
    );
    expect(screen.getByText("Something")).toBeDefined();
  });

  test("(Contact Details) should render telphone if email is not present.", () => {
    render(<ContactDetails title="Something" tel="1234444555" />);
    expect(screen.getByText("1234444555")).toBeDefined();
  });

  test("(Contact Details) should render email if telphone is not present.", () => {
    render(<ContactDetails title="Something" email="something@example.com" />);
    expect(screen.getByText("something@example.com")).toBeDefined();
  });

});

