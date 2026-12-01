
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, setCart } = useAppContext();
  const navigate = useNavigate();

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? {
            ...item,
            quantity: Math.max(1, item.quantity - 1)
          }
        : item
    );

    setCart(updatedCart);
  };

  // Remove movie
  const removeItem = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  // Total price
  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.ticketprice || item.price || 0) *
        item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1 className="cart-heading">My Booking Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <button onClick={() => navigate("/")}>
            Explore Movies
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">

            {cart.map((item) => (
              <div className="cart-item" key={item._id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div className="cart-details">

                  <h2>{item.name}</h2>

                  <p>
                    Ticket: ₹{Number(item.ticketprice || item.price || 0)}
                  </p>

                  <div className="quantity-section">

                    <span>Quantity:</span>

                    <button
                      className="quantity-btn"
                      onClick={() => decreaseQuantity(item._id)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span className="quantity-number">
                      {item.quantity}
                    </span>

                    <button
                      className="quantity-btn"
                      onClick={() => increaseQuantity(item._id)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item._id)}
                  >
                    Remove
                  </button>

                </div>

                <div className="item-total">
                  ₹
                  {Number(item.ticketprice || item.price || 0) *
                    item.quantity}
                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h2>
              Total: <span>₹{total}</span>
            </h2>

            <button
              className="payment-btn"
              onClick={() => navigate("/payment")}
            >
              Proceed to Payment
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
