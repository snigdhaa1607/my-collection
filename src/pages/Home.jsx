import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div className="hero">
      <h1>Welcome to My Movies</h1>
      <p>
        I have <strong>{items.length}</strong> favourite movies in my collection.
      </p>
      <Link className="btn" to="/items">Browse movies</Link>
    </div>
  );
}