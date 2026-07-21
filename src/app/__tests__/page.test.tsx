import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomePage from "../page";

describe("HomePage", () => {
  it("renders the title", () => {
    render(<HomePage />);
    expect(screen.getByText("GitHub City")).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<HomePage />);
    expect(
      screen.getByText("Your developer journey, visualized as a place."),
    ).toBeInTheDocument();
  });
});
