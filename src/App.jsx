
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

import "./App.css";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

       
          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/payment"
              element={
                <h1 className="page-message">
                  Payment Page
                </h1>
              }
            />
          </Route>

        </Routes>

        <Footer />

      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
