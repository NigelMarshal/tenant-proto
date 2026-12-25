import { expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Receipts } from "../Components";

const shownCosts = () =>
  screen
    .getAllByText(/^AED/)
    .map((cell) => Number(cell.textContent.replace(/[^\d.]/g, "")));

test("the cost sorts up on the first click and down on the second", () => {
  render(<Receipts />);
  fireEvent.click(screen.getByRole("columnheader", { name: /Cost/ }));
  expect(shownCosts()).toEqual([4560, 6850, 12345]);
  fireEvent.click(screen.getByRole("columnheader", { name: /Cost/ }));
  expect(shownCosts()).toEqual([12345, 6850, 4560]);
});
