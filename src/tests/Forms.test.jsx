import { afterEach, expect, test, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { message } from "antd";
import { MaintenanceRequest, MovingOutRequest } from "../Components/Forms";

afterEach(() => act(() => message.destroy()));

const submit = () =>
  fireEvent.click(screen.getByRole("button", { name: "Submit" }));

const fillMovingOutWithoutDate = () => {
  fireEvent.click(screen.getByLabelText("I will hire a painter"));
  fireEvent.click(screen.getByLabelText(/I understand I am responsible/));
};

test("the move-out form refuses a request without a date", async () => {
  render(<MovingOutRequest />);
  fillMovingOutWithoutDate();
  submit();
  expect(await screen.findByText("Please select a date")).toBeTruthy();
  expect(screen.queryByText(/Request sent/)).toBeNull();
});

test("the move-out form says that a complete request is sent, then empties", async () => {
  render(<MovingOutRequest />);
  fillMovingOutWithoutDate();
  const date = screen.getByLabelText("Move out date");
  fireEvent.mouseDown(date);
  fireEvent.change(date, { target: { value: "2099-01-15" } });
  fireEvent.click(document.querySelector('td[title="2099-01-15"]'));
  submit();
  expect(await screen.findByText(/Request sent \(demo\)/)).toBeTruthy();
  //The form makes a new field when it empties, so look it up again
  expect(screen.getByLabelText("Move out date").value).toBe("");
});

test("the maintenance form keeps a picked picture in the browser and says that the request is sent", async () => {
  const send = vi.spyOn(XMLHttpRequest.prototype, "send").mockReturnValue();
  const { container } = render(<MaintenanceRequest />);
  fireEvent.mouseDown(screen.getByRole("combobox"));
  fireEvent.click(await screen.findByText("Plumbing"));
  const picture = new File(["x"], "leak.png", { type: "image/png" });
  fireEvent.change(container.querySelector('input[type="file"]'), {
    target: { files: [picture] },
  });
  expect(await screen.findByText("leak.png")).toBeTruthy();
  submit();
  expect(await screen.findByText(/Request sent \(demo\)/)).toBeTruthy();
  expect(send).not.toHaveBeenCalled();
});
