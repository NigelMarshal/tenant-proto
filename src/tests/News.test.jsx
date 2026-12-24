import { beforeEach, expect, test, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { News } from "../Components/Widgets";

const answerWith = (answer) => vi.stubGlobal("fetch", vi.fn(answer));

beforeEach(() => vi.stubEnv("LIVE_NEWS", "yes"));

test("without a key it shows the sample stories and calls nobody", () => {
  vi.stubEnv("LIVE_NEWS", "");
  answerWith(() => Promise.reject(new Error("must not be called")));
  render(<News />);
  expect(screen.getAllByText(/^Sample story/)).toHaveLength(3);
  expect(fetch).not.toHaveBeenCalled();
});

test("it shows a loading sign, then the live news", async () => {
  const articles = [{ _id: "1", title: "Live title", link: "https://a.test" }];
  answerWith(() => Promise.resolve(Response.json({ articles })));
  const { container } = render(<News />);
  expect(container.querySelector(".ant-spin-spinning")).toBeTruthy();
  expect(await screen.findByRole("link", { name: "Live title" })).toBeTruthy();
  await waitFor(() =>
    expect(container.querySelector(".ant-spin-spinning")).toBeNull()
  );
});

test.each([
  [
    "an error status",
    () => Promise.resolve(Response.json({}, { status: 500 })),
  ],
  ["no connection", () => Promise.reject(new TypeError("Failed to fetch"))],
])("it says so when the news fails with %s", async (_, answer) => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  answerWith(answer);
  render(<News />);
  expect(await screen.findByText(/could not be loaded/)).toBeTruthy();
});
