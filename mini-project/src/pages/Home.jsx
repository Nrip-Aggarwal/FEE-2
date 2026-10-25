import { useLocation, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="home">
      {location.state?.message && <p className="success">{location.state.message}</p>}
      <div className="banner">
        <p className="small-text">WELCOME TO SIMPLE STORE</p>
        <h1>Everything you need, in one place.</h1>
        <p>Find your favourite products at affordable prices.</p>
        <div className="buttons">
          <button onClick={() => navigate("/products")}>Shop Now</button>
          <button className="light-btn" onClick={() => navigate("/cart")}>View Cart</button>
        </div>
      </div>
      <div className="home-info">
        <h2>Shopping made simple</h2>
        <p>Browse our products, add your favourites to the cart and enjoy an easy shopping experience.</p>
      </div>
    </div>
  );
}

export default Home;