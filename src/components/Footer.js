import { Container } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-3">
      <Container>
        <p className="mb-1"><strong>CINEMA TICKET</strong></p>
        <p className="mb-1">Student Name: Nguyen Doan Nam | Student ID: HE171095 | Class: FER202_BL5</p>
        <p className="mb-1">Email: [namndhe171095@fpt.edu.vn] | Contact: [0999999999]</p>
        <small>© {new Date().getFullYear()} CINEMA TICKET</small>
      </Container>
    </footer>
  );
}
