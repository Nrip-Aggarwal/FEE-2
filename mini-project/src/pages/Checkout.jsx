import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../features/cart/cartSlice";

function Checkout() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function placeOrder() {
    dispatch(clearCart());
    navigate("/", { state: { message: "Your demo order has been placed!" } });
  }

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h1>No items to checkout</h1>
        <Link to="/products" className="button-link">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="checkout page">
      <h1 className="page-title">Checkout</h1>
      <div className="summary checkout-summary">
        <h2>Order Summary</h2>
        {items.map(item => (
          <div className="summary-line" key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
          </div>
        ))}
        <hr />
        <div className="summary-line">
          <strong>Total</strong>
          <strong>₹{total.toLocaleString("en-IN")}</strong>
        </div>
        <button className="checkout-btn" onClick={placeOrder}>Place Demo Order</button>
      </div>
    </div>
  );
}

export default Checkout;