import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { UpcomingPayments } from "../Components/Widgets";

test.each([
  ["2026-12-24T15:00:00", "January 20th 2027 (27 days away)"],
  ["2026-03-20T23:30:00", "March 20th 2026 (today)"],
  ["2026-03-19T09:00:00", "March 20th 2026 (1 day away)"],
  ["2026-01-31T09:00:00", "February 20th 2026 (20 days away)"],
])("on %s the rent is due on %s", (now, text) => {
  vi.useFakeTimers({ now: new Date(now), toFake: ["Date"] });
  render(<UpcomingPayments />);
  expect(screen.getByText(/20th/).textContent).toBe(text);
});
