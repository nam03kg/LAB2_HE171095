import { useEffect, useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";
import initialMovies from "./data/movies";
import "./App.css";

export default function App() {
  const [filter, setFilter] = useState("Movies");
  const [{ movies, quantities }, setBooking] = useState({
    movies: initialMovies,
    quantities: {},
  });

  function buyTicket(id) {
    setBooking((current) => {
      const selected = current.movies.find((movie) => movie.id === id);
      if (!selected || selected.availableTickets <= 0 || selected.status === "Coming Soon") {
        return current;
      }

      return {
        movies: current.movies.map((movie) =>
          movie.id === id
            ? { ...movie, availableTickets: movie.availableTickets - 1, soldTickets: movie.soldTickets + 1 }
            : movie
        ),
        quantities: { ...current.quantities, [id]: (current.quantities[id] ?? 0) + 1 },
      };
    });
  }

  const visibleMovies = filter === "Movies" ? movies : movies.filter((movie) => movie.status === filter);
  const tickets = movies
    .filter((movie) => quantities[movie.id] > 0)
    .map((movie) => ({ ...movie, quantity: quantities[movie.id] }));
  const totalTickets = tickets.reduce((total, ticket) => total + ticket.quantity, 0);

  useEffect(() => {
    document.title = `CINEMA TICKET | My Tickets (${totalTickets})`;
  }, [totalTickets]);

  return (
    <>
      <Header filter={filter} onFilter={setFilter} totalTickets={totalTickets} />
      <main>
        <Banner />
        <MovieList movies={visibleMovies} onBuy={buyTicket} title={filter} />
        <MyTickets tickets={tickets} />
      </main>
      <Footer />
    </>
  );
}
