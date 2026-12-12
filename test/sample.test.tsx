import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

function TitleText() {
  return <h1>Title</h1>;
}

export default TitleText;

describe("Greeting", () => {
  it("render a default greeting", () => {
    render(<TitleText />);
    expect(screen.getByText("Title")).toBeInTheDocument();
  });
});
