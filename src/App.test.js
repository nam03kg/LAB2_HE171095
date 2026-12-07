import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("purchases the remaining tickets and updates the ticket table", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "My Tickets (0)" })).toBeInTheDocument();
  const card = screen.getByText("Kung Fu Panda 4").closest(".card");
  const buy = within(card).getByRole("button", { name: "Buy Ticket" });

  for (let i = 0; i < 30; i += 1) {
    fireEvent.click(buy);
  }
  fireEvent.click(buy);

  expect(buy).toBeDisabled();
  expect(within(card).getByText("OUT OF STOCK")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "My Tickets (30)" })).toBeInTheDocument();
  const table = screen.getByRole("table");
  expect(within(table).getByRole("rowheader", { name: "Kung Fu Panda 4" })).toBeInTheDocument();
  expect(within(table).getByRole("cell", { name: "30" })).toBeInTheDocument();
});
