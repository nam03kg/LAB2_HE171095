import { Col, Container, Row } from "react-bootstrap";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onBuy, title }) {
  return (
    <Container as="section" id="movies" className="py-4">
      <h1 className="h3 mb-3">{title}</h1>
      {movies.length === 0 && <p>No movies in this category.</p>}
      <Row className="g-3">
        {movies.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} lg={4}>
            <MovieCard movie={movie} onBuy={onBuy} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
