import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import CustomHeader from "./CustomHeader";

describe("CustomHeader", () => {
  const title = "Test title";
  const description = "Test description";

  test("should render the title correclty", () => {
    render(<CustomHeader title={title} />);
    // screen.debug();
    expect(screen.getByText(title)).toBeDefined();
  });

  test("should render the description correctly when provided", () => {
    render(<CustomHeader title={title} description={description} />);
    // screen.debug();
    expect(screen.getByText(description)).toBeDefined();
    expect(screen.getByRole("paragraph")).toBeDefined();
    expect(screen.getByRole("paragraph").innerHTML).toBe(description);
  });

  test("should not render description when not provided", () => {
    const { container } = render(<CustomHeader title={title} />);
    const divElement = container.querySelector(".content-center");

    const h1 = divElement?.querySelector("h1");
    expect(h1?.innerHTML).toBe(title);

    const p = divElement?.querySelector("p");
    expect(p).toBeNull();
  });
});
