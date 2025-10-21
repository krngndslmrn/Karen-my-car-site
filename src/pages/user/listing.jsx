import React, { useState, useMemo } from "react";
import Card from "../../components/ui/Card";
import "../..//App.css";

const carData = [
  { id: 1, model: "Honda Civic", image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Compact sedan, reliable daily driver", price: "₱1,200,000" },
  { id: 2, model: "Toyota Vios", image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Fuel efficient and affordable", price: "₱900,000" },
  { id: 3, model: "Mazda 3", image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Stylish and fun to drive", price: "₱1,350,000" },
  { id: 4, model: "Hyundai Tucson", image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Comfortable SUV", price: "₱1,800,000" },
  { id: 5, model: "Tesla Model 3", image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Electric with autopilot features", price: "₱2,500,000" },
  // add more as needed
];

export default function Listing() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 3;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return carData.filter(
      (c) => c.model.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  return (
    <div className="listing-page">
      <h2>Car Listing</h2>

      <div className="listing-controls">
        <input
          placeholder="Search by model or description..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          className="search-input"
        />
      </div>

      <div className="listing-grid">
        {pageItems.map((car) => (
          <Card
            key={car.id}
            image={car.image}
            title={car.model}
            description={car.description}
            price={car.price}
            onClick={() => alert(`${car.model}\n\n${car.description}\nPrice: ${car.price}`)}
          />
        ))}
      </div>

      <div className="pagination">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
        <span>Page {page} / {totalPages}</span>
        <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
      </div>
    </div>
  );
}
