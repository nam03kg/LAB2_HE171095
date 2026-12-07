import { Container, Nav, Navbar } from "react-bootstrap";
import { FaFilm, FaTicketAlt } from "react-icons/fa";

export default function Header({ filter, onFilter, totalTickets }) {
  return (
    <Navbar id="home" bg="dark" variant="dark" expand="md" collapseOnSelect>
      <Container>
        <Navbar.Brand href="#home" onClick={() => onFilter("Movies")}>
          <FaFilm aria-hidden="true" /> Nam Cinema
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="cinema-nav" />
        <Navbar.Collapse id="cinema-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" eventKey="home" onClick={() => onFilter("Movies")}>Home</Nav.Link>
            {["Movies", "Now Showing", "Coming Soon"].map((item) => (
              <Nav.Link key={item} href="#movies" eventKey={item} active={filter === item} onClick={() => onFilter(item)}>
                {item}
              </Nav.Link>
            ))}
            <Nav.Link href="#tickets" eventKey="tickets">
              <FaTicketAlt aria-hidden="true" /> My Tickets ({totalTickets})
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
