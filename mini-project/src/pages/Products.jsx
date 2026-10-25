import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import products from "../data/products";

function Products() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");

  const filteredProducts = products.filter(product => {
    const matchName = product.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || product.category === category;
    return matchName && matchCategory;
  });

  function handleAdd(product) {
    dispatch(addToCart(product));
    setMessage(product.name + " added to cart!");
  }

  return (
    <div className="page">
      <h1 className="page-title">Our Products</h1>
      <p className="subtitle">Find something you love.</p>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>
      </div>
      {message && <p className="success">{message}</p>}
      <div className="product-grid">
        {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <p className="category">{product.category}</p>
              <h3>{product.name}</h3>
              <h2>₹{product.price.toLocaleString("en-IN")}</h2>
              <button onClick={() => handleAdd(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
      {filteredProducts.length === 0 && <p className="empty">No products found.</p>}
    </div>
  );
}

export default Products;