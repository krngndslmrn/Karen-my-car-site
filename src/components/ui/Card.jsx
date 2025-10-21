import React from "react";

/**
 * Card props:
 * - image: url
 * - title: string
 * - description: string
 * - price: string (optional)
 * - onClick: function (optional)
 */
const Card = ({ image, title, description, price, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      {image && <img src={image} alt={title} className="card-img" />}
      <h4 className="card-title">{title}</h4>
      <p className="card-desc">{description}</p>
      {price && <div className="card-price">{price}</div>}
    </div>
  );
};

export default Card;
