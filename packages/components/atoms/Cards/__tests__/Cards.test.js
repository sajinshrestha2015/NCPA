import React from "react";
import { render, fireEvent, screen } from "@testing-library/react-native";
import { ImageTextIconCard } from "../src/ImageTextIconCard";
import { TextIconCardWithCTA } from "../src/TextIconCardWithCTA";
import { TextInfoCard2 } from "../src/TextInfoCard2";
import { TextInfoCard1 } from "../src/TextInfoCard1";
import { TextIconCardWithCTABorder } from "../src/TextIconCardWithCTABorder";
import { PolicyInfoCard } from "../src/PolicyInfoCard";

describe("Render all Card in folder", () => {
  test("Render ImageTextIconCard", () => {
    render(<ImageTextIconCard />);
  });
  test("Render TextIconCardWithCTA", () => {
    render(<TextIconCardWithCTA />);
  });
  test("Render TextInfoCard2", () => {
    render(<TextInfoCard2 />);
  });
  test("Render TextInfoCard1", () => {
    render(<TextInfoCard1 />);
  });
  test("Render TextIconCardWithCTABorder", () => {
    render(<TextIconCardWithCTABorder />);
  });
  test("Render PolicyInfoCard", () => {
    render(<PolicyInfoCard />);
  });
});
