import React from "react";
import "./IngredientCard.css";

const IngredientCard = ({ image, name, description, link }) => {
  return (
    <div className="ingredient-card">
      <a href={link} target="_blank" rel="noopener noreferrer">
        <img src={image} alt={name} className="ingredient-img" />
      </a>
      <h3 className="ingredient-name">{name}</h3>
      <p className="ingredient-description">{description}</p>
    </div>
  );
};

export default IngredientCard;
