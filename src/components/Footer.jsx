
import { useNavigate } from "react-router-dom";
import {
  FacebookOutlined,
  InstagramOutlined,
  YoutubeOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

import cinemaLogo from "../assets/cinema.png";
import "./Footer.css";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="niha-footer">

      <div className="footer-container">

        <div className="footer-section footer-brand">
          <div
            className="footer-logo"
            onClick={() => navigate("/")}
          >
            <img src={cinemaLogo} alt="NIHA Logo" />
            <h2>NIHA</h2>
          </div>

          <p>
            Your ultimate movie booking destination.
            Discover movies, explore details and book
            your favorite movie tickets with NIHA.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              <FacebookOutlined />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <InstagramOutlined />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
              <YoutubeOutlined />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/")}>Movies</li>
            <li onClick={() => navigate("/cart")}>My Cart</li>
            <li onClick={() => navigate("/login")}>Login</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Information</h3>

          <ul>
            <li>About NIHA</li>
            <li>Movie Booking</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className="footer-section footer-contact">
          <h3>Contact Us</h3>

          <p>
            <EnvironmentOutlined />
            Chennai, Tamil Nadu
          </p>

          <p>
            <MailOutlined />
            support@niha.com
          </p>

          <p>
            <PhoneOutlined />
            +91 98765 43210
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NIHA Movie Booking.
          All Rights Reserved.
        </p>

        <p>
          Made with <span>♥</span> for Movie Lovers
        </p>
      </div>

    </footer>
  );
}

export default Footer;
