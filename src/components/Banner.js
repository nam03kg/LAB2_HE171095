import { Carousel } from "react-bootstrap";

const slides = [
  ["banner1.jpg", "DISCOVER YOUR MOVIE", "Enjoy the latest movies and exciting cinema experiences."],
  ["banner2.jpg", "SPECIAL MOVIE TICKET", "Get special offers when booking your favorite movie tickets."],
  ["banner3.jpg", "BOOK YOUR TICKETS NOW", "Choose your favorite movie and book your tickets today."],
];

export default function Banner() {
  return (
    <Carousel interval={4000} controls indicators>
      {slides.map(([image, title, description]) => (
        <Carousel.Item key={image}>
          <img className="cinema-banner" src={process.env.PUBLIC_URL + "/images/" + image} alt="" />
          <Carousel.Caption>
            <h2 className="h4">{title}</h2>
            <p>{description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
