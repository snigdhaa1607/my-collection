import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div className="empty">
        <h2>No movie has that id.</h2>
        <Link className="btn" to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <h1>{item.name}</h1>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Year:</strong> {item.year}</p>
      <p><strong>Rating:</strong> ⭐ {item.rating}</p>
      <Link className="btn" to="/items">← Back to list</Link>
    </div>
  );
}