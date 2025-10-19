import React from "react";
import IngredientCard from "./IngredientCard";
import "./IngredientSection.css";

const ingredients = [
  {
    name: "Cnestis ferruginea",
    image: "cnestis.jpg",
    description: "Traditionally used in African medicine to treat inflammation, skin conditions, and infections. It’s rich in antioxidants and believed to support kidney function.",
    link: 'https://en.wikipedia.org/wiki/Cnestis_ferruginea'
  },
  {
    name: "Carpolobia alba",
    image: "carpolobia.jpeg",
    description: "Known for its aphrodisiac and tonic properties. It's used in herbal remedies to improve energy, liver health, and detoxification.",
    link: 'https://en.wikipedia.org/wiki/Carpolobia'
  },
  {
    name: "Heliotropium indicum",
    image: 'helio.jpg',
    description: "Used for wound healing, anti-inflammatory purposes, and detox. Often included in herbal remedies for its antimicrobial effects.",
    link: 'https://en.wikipedia.org/wiki/Heliotropium_indicum'
  },
];

function IngredientSection() {
  return (
    <div className="ingredients-section" id="ingredients">
      <h2 className="text-success">Ingredients</h2>
      <div className="ingredient-grid">
        {ingredients.map((item, index) => (
          <IngredientCard
            key={index}
            image={item.image}
            name={item.name}
            description={item.description}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
}

export default IngredientSection;

