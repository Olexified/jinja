import React from 'react';
import './HeroSection.css';

function HeroSection() {
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

     return (
    <div>

      {/* Hero Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            
            {/* LEFT TEXT */}
            <div className="col-md-6">
              <h1 className="display-5 fw-bold text-danger">JINJA <span className="text-success">Herbal Extracts</span></h1>
              <p className="lead mt-3 border-start ps-3 border-3 border-success">
                Improved Health with the powerful combination of Roots and Herbs
              </p>
              <ul className="list-unstyled mt-4">
                <li className="mb-2">🍃 Enhances the immune system</li>
                <li className="mb-2">🍃 Fights bacterial, fungi, viral & parasitic diseases</li>
                <li className="mb-2">🍃 Good for treatment of pile</li>
                <li className="mb-2">🍃 Combats infections & more</li>
              </ul>
              <a href="#" className="btn btn-danger btn-lg mt-3">BUY NOW 🛒</a>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-md-6 text-center">
              <img
                src="ec3ae0d4-78d6-4f97-b2f7-6008d203a40a.jpeg"
                alt="Jinja Herbal Drink"
                className="img-fluid rounded"
                style={{ maxHeight: "400px" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HeroSection;