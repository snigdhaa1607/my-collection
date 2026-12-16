import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <div className="card">
      <span className="tag">{item.category}</span>

      <h3>{item.name}</h3>

      <p className="muted">
        {item.year} · ⭐ {item.rating}
      </p>

      <Link className="btn" to={`/items/${item.id}`}>
        View details
      </Link>
    </div>
  );
}