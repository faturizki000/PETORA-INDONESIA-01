import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("HomePage", () => {
  it("renders the initial project placeholder without business features", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: "Fondasi PETORA Indonesia siap" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Belum ada fitur bisnis yang dikonfigurasi.")).toBeInTheDocument();
  });
});
