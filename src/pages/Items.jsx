import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [search, setSearch] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Movies</h1>
      <input
        className="search"
        type="search"
        placeholder="Search a movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p className="muted">
        Showing {visible.length} of {items.length}
      </p>

      {visible.length === 0 ? (
        <p className="empty">Nothing found. Try another name.</p>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}