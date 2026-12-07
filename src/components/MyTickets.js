import { Container, Table } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function MyTickets({ tickets }) {
  return (
    <Container as="section" id="tickets" className="pb-4">
      <h2 className="h3"><FaTicketAlt aria-hidden="true" /> My Tickets</h2>
      {tickets.length === 0 ? (
        <p>No tickets purchased yet.</p>
      ) : (
        <Table responsive striped>
          <thead>
            <tr><th>Movie</th><th>Quantity</th><th>Ticket Price</th><th>Total Price</th></tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <th scope="row">{ticket.name}</th>
                <td>{ticket.quantity}</td>
                <td>{currency.format(ticket.price)}</td>
                <td>{currency.format(ticket.price * ticket.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
