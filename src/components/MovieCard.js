import { Badge, Button, Card } from "react-bootstrap";

export default function MovieCard({ movie, onBuy }) {
  const soldOut = movie.availableTickets === 0;
  const comingSoon = movie.status === "Coming Soon";

  return (
    <Card className="h-100">
      <Card.Img className="movie-poster" variant="top" src={movie.image} alt={movie.name} />
      <Card.Body>
        <Card.Title>{movie.name}</Card.Title>
        <p>{movie.genre}</p>
        <p>Giá vé: {movie.price.toLocaleString("vi-VN")} ₫</p>
        <p>Vé còn lại: {movie.availableTickets}</p>

        <Badge bg={soldOut ? "danger" : "success"}>
          {soldOut ? "OUT OF STOCK" : "AVAILABLE"}
        </Badge>

        <div className="mt-3">
          <Button disabled={soldOut || comingSoon} onClick={() => onBuy(movie.id)}>
            Buy Ticket
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
