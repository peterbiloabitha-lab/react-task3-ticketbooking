
import { Input, Button, Badge } from "antd";
import cinemaLogo from "../assets/cinema.png";
import {
  SearchOutlined,
  ShoppingCartOutlined
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const {
    isLoggedIn,
    logout,
    cart,
    search,
    setSearch
  } = useAppContext();

  return (
    <nav className="niha-navbar">

      <h1
        className="niha-logo"
        onClick={() => navigate("/")}
      >
        
      </h1>
<div
  className="niha-logo-section"
  onClick={() => navigate("/")}
>
  <img
    src={cinemaLogo}
    alt="NIHA Logo"
    className="niha-logo"
  />

  <span className="niha-brand-name">NIHA</span>
</div>
      <div className="niha-search">
        <Input
          placeholder="Search for movies..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
        />
      </div>

      <div className="niha-nav-links">

        <span onClick={() => navigate("/")}>
          Home
        </span>

        <span onClick={() => navigate("/")}>
          Movies
        </span>

        <span onClick={() => navigate("/cart")}>
          <Badge count={cart.length}>
            <ShoppingCartOutlined
              style={{ fontSize: 24, color: "white" }}
            />
          </Badge>
        </span>

        {isLoggedIn ? (
          <Button danger onClick={() => {
            logout();
            navigate("/");
          }}>
            Logout
          </Button>
        ) : (
          <Button
            type="primary"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
