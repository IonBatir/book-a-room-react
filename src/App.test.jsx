import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material";
import { vi, describe, it, expect } from "vitest";
import App from "./App";

vi.mock("./api", () => ({
  fetchItems: vi.fn(endpoint => {
    if (endpoint === "city") return Promise.resolve({ cities: [] });
    return Promise.resolve({ hotels: [], rooms: [], reviews: [], bookings: [] });
  }),
  updateItem: vi.fn(() => Promise.resolve({ message: "Updated" })),
  addItem: vi.fn(() => Promise.resolve({ message: "Added" })),
  deleteItem: vi.fn(() => Promise.resolve({ message: "Deleted" }))
}));

describe("<App />", () => {
  it("renders without crashing", async () => {
    render(
      <ThemeProvider theme={createTheme()}>
        <App />
      </ThemeProvider>
    );
    expect(screen.getByText(/Book A Room - Control Panel/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    });
  });
});
