
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import { Button, Spin, message } from "antd";
import { useAppContext } from "../context/AppContext";

import "./MovieDetails.css";

const API = "https://backend-crud-one.vercel.app/product";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const { isLoggedIn, addToCart } = useAppContext();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(API);

        const selectedMovie = response.data.find(
          (item) => item._id === id
        );

        setMovie(selectedMovie || null);
      } catch (error) {
        message.error("Unable to load movie details");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          pendingMovie: movie,
          from: "/cart",
        },
      });

      return;
    }

    addToCart(movie);
    message.success("Movie added to cart!");
  };

  if (loading) {
    return (
      <div className="details-loading">
        <Spin size="large" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h2>Movie Not Found</h2>
        <Button onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="details-container">


      <div className="details-image">
        <img
          src={movie.image}
          alt={movie.name || movie.title}
        />
      </div>

      
      <div className="details-content">

        <h1>{movie.name || movie.title}</h1>

        <p>
          <strong>Release Date:</strong>{" "}
          {movie.releasedate || "N/A"}
        </p>

        <p>
          <strong>Director:</strong>{" "}
          {movie.director || "N/A"}
        </p>

        <p>
          <strong>Budget:</strong>{" "}
          {movie.budget || "N/A"}
        </p>

        <p className="movie-description">
          <strong>Description:</strong>{" "}
          {movie.description || "No description available"}
        </p>

        <h2 className="details-price">
          Ticket Price: ₹{movie.ticketprice || movie.price || 0}
        </h2>

        <div className="details-buttons">

          <Button
            type="primary"
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>

          <Button
            className="back-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>

        </div>

      </div>
    </div>
  );
}

export default MovieDetails;
