import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about page">
      <h1>About Simple Store</h1>
      <p>Simple Store is a mini e-commerce website created using React, React Router and Redux Toolkit.</p>
      <p>Our goal is to make online shopping simple. Users can browse products, search by name, filter categories and manage their cart.</p>
      <p>The website also saves cart items in localStorage so they remain available after refreshing the page.</p>
      <Link to="/" className="button-link">Back to Home</Link>
    </div>
  );
}

export default About;