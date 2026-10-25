import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "../features/cart/cartSlice";

function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your cart is empty</h1>
        <p>You have not added any products yet.</p>
        <Link to="/products" className="button-link">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")}</p>
                <div className="quantity">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                </div>
                <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
              <h3>₹{(item.price * item.quantity).toLocaleString("en-IN")}</h3>
            </div>
          ))}
        </div>
        <div className="summary">
          <h2>Order Summary</h2>
          <div className="summary-line">
            <span>Total Items</span>
            <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <div className="summary-line">
            <span>Total Price</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
          <button className="checkout-btn" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
          <button className="clear-btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;