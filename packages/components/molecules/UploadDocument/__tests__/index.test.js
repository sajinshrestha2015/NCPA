import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import UploadDocument from "../src/UploadDocument";
jest.mock("react-native-image-picker", () => ({
  showImagePicker: jest.fn(),
  launchCamera: jest.fn(),
}));

describe("UploadDocument test cases", () => {
  test("should render without props ", () => {
    render(<UploadDocument />);
  });
  test("should render with props ", () => {
    render(
      <UploadDocument
        onUploadDocumentPress={() => {}}
        files={[]}
        onDeleteFilePress={() => {}}
      />
    );
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <UploadDocument
        onUploadDocumentPress={() => {}}
        files={[]}
        onDeleteFilePress={() => {}}
      />
    );
  });
});
