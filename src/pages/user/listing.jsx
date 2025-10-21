import React from "react";

const Listing = () => {
  const cars = [
    { id: 1, name: "Toyota Vios", price: "₱850,000", image: "https://cdn.pixabay.com/photo/2016/11/29/05/08/auto-1868726_1280.jpg" },
    { id: 2, name: "Honda Civic", price: "₱1,100,000", image: "https://cdn.pixabay.com/photo/2016/11/21/15/47/auto-1846910_1280.jpg" },
    { id: 3, name: "Ford Ranger", price: "₱1,300,000", image: "https://cdn.pixabay.com/photo/2015/01/19/13/51/pickup-604672_1280.jpg" },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🚗 Car Listings</h1>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "20px"
      }}>
        {cars.map((car) => (
          <div key={car.id} style={{
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "10px",
            textAlign: "center"
          }}>
            <img src={car.image} alt={car.name} style={{ width: "100%", borderRadius: "10px" }} />
            <h3>{car.name}</h3>
            <p>{car.price}</p>
            <button style={{
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "5px",
              cursor: "pointer"
            }}>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listing;
