import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "../page";

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

describe("HomePage", () => {
  it("renders the title", () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText("GitHub City")).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    renderWithProviders(<HomePage />);
    expect(
      screen.getByText("Your developer journey, visualized as a place."),
    ).toBeInTheDocument();
  });
});
