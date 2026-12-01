
import { useState } from "react";
import { Input, Button, Card, message } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Login() {
  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const { login, addToCart } = useAppContext();

  const handleSubmit = () => {
    if (!email || !password) {
      message.error("Please enter email and password");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (isRegister) {
      if (!name) {
        message.error("Please enter your name");
        return;
      }

      if (savedUser) {
        message.error("Account already exists. Please login.");
        setIsRegister(false);
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify({ name, email, password })
      );

      message.success("Registration successful!");
    } else {
      if (
        !savedUser ||
        savedUser.email !== email ||
        savedUser.password !== password
      ) {
        message.error("Invalid email or password");
        return;
      }

      message.success("Login successful!");
    }

    login();

    const pendingMovie = location.state?.pendingMovie;

    if (pendingMovie) {
      addToCart(pendingMovie);
    }

    const redirectPath = location.state?.from || "/";

    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <h1>{isRegister ? "Create Account" : "Welcome Back"}</h1>

        <p>
          {isRegister
            ? "Register to book your favorite movies"
            : "Login to continue your booking"}
        </p>

        {isRegister && (
          <Input
            size="large"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <Input
          size="large"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input.Password
          size="large"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          type="primary"
          size="large"
          block
          onClick={handleSubmit}
        >
          {isRegister ? "Register" : "Login"}
        </Button>

        <p className="register-text">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? " Login" : " Register"}
          </span>
        </p>
      </Card>
    </div>
  );
}

export default Login;
