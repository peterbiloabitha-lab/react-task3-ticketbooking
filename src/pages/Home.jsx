
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Card,
  Row,
  Col,
  Button,
  Spin,
  message,
  Empty
} from "antd";

import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

import "./Home.css";

const API = "https://backend-crud-one.vercel.app/product";

function Home() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const {
    isLoggedIn,
    addToCart,
    search
  } = useAppContext();

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const response = await axios.get(API);

        setMovies(response.data);

      } catch (error) {

        message.error("Unable to load movies");

      } finally {

        setLoading(false);

      }

    };

    fetchMovies();

  }, []);

  const filteredMovies = movies.filter((movie) => {

    const movieName = movie.name || movie.title || "";

    return movieName
      .toLowerCase()
      .includes(search.toLowerCase());

  });

  const handleAddToCart = (movie) => {

    if (!isLoggedIn) {

      navigate("/login", {
        state: {
          pendingMovie: movie,
          from: "/cart"
        }
      });

      return;

    }

    addToCart(movie);

    message.success("Movie added to cart!");

  };

  if (loading) {

    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );

  }

  return (

    <div className="home-container">

      <div className="home-heading">

       

      </div>

      <Row gutter={[24, 24]}>

        {filteredMovies.length > 0 ? (

          filteredMovies.map((movie) => (

            <Col
              xs={24}
              sm={12}
              md={8}
              lg={6}
              key={movie._id}
            >

              <Card
                hoverable={false}
                className="movie-card"

                cover={
                  <img
                    src={movie.image}
                    alt={movie.name || movie.title}
                    className="movie-image"
                  />
                }
              >

                <h3>
                  {movie.name || movie.title}
                </h3>

                <p>
                  Release: {movie.releasedate || "N/A"}
                </p>

                <h3 className="movie-price">
                  ₹{movie.ticketprice}
                </h3>

                <Button
                  block
                  type="primary"
                  className="view-details-btn"
                  onClick={() =>
                    navigate(`/movie/${movie._id}`)
                  }
                >
                  View Details
                </Button>

                <Button
                  block
                  className="add-button"
                  onClick={() => handleAddToCart(movie)}
                >
                  Add to Cart
                </Button>

              </Card>

            </Col>

          ))

        ) : (

          <Col span={24}>
            <Empty
              description="No movies found"
            />
          </Col>

        )}

      </Row>

    </div>

  );

}

export default Home;
