import React from "react";
import './App.css'

import HeroSection from './components/HeroSection';
import IngredientSection from './components/IngredientSection';
import WhyDrinkSection from './components/WhyDrinkSection';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">
      <div>
      <Navbar />
      </div>
      <div>
      <HeroSection />
      </div>
      <div>
      <IngredientSection />
      </div>
      <WhyDrinkSection />
    </div>
  );
}

export default App;