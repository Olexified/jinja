import React from 'react';
import './WhyDrinkSection.css';

const WhyDrinkSection = () => {
  const reasons = [
    {
      title: "100% Natural",
      desc: "No artificial chemicals or preservatives. Only herbal goodness.",
      icon: "🌿"
    },
    {
      title: "Boosts Immunity",
      desc: "Strengthens your natural defenses for long-term vitality.",
      icon: "🛡️"
    },
    {
      title: "Detoxifies",
      desc: "Flushes harmful toxins and promotes healthy organs.",
      icon: "💧"
    },
    {
      title: "Energy & Focus",
      desc: "Increases stamina and mental alertness with natural ingredients.",
      icon: "⚡"
    }
  ];

  return (
    <section className="why-drink-section" id="why-drink">
        <h2 className='section-title'>Why drink Jinja?</h2>
        <div className='reason-cards'>
            {reasons.map((reason, index) => (
                <div key={index} className='reason-card'>
                    <span className='icon'>{reason.icon}</span>
                </div>
            ))}
        </div>
    </section>
  );
};

export default WhyDrinkSection;
