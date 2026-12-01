
import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

  // Cart State
  const [cart, setCart] = useState([]);

  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("login") === "true"
  );

  // Search State
  const [search, setSearch] = useState("");

  // Login Function
  const login = () => {
    localStorage.setItem("login", "true");
    setIsLoggedIn(true);
  };

  // Logout Function
  const logout = () => {
    localStorage.removeItem("login");
    setIsLoggedIn(false);
    setCart([]);
  };

  // Add to Cart Function
  const addToCart = (movie) => {

    setCart((previous) => {

      const exists = previous.find(
        (item) => item._id === movie._id
      );

      if (exists) {
        return previous;
      }

      return [
        ...previous,
        {
          ...movie,
          quantity: 1
        }
      ];

    });

  };

  return (
    <AppContext.Provider
      value={{
        cart,
        setCart,

        isLoggedIn,
        setIsLoggedIn,
        login,
        logout,

        addToCart,

        search,
        setSearch
      }}
    >
      {children}
    </AppContext.Provider>
  );

}

export const useAppContext = () => useContext(AppContext);
