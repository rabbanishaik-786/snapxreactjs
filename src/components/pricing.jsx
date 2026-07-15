const plans = [
  { title: "Basic Plan", price: "$25 USD" },
  { title: "Standard Plan", price: "$45 USD" },
  { title: "Advanced Plan", price: "$85 USD" },
];

function Pricing() {
  return (
    <section className="section pricing">
      <small>OUR PRICING</small>
      <h2>
        Photography <span>Contest Plans</span> And Price <span>Awards</span>
      </h2>

      <div className="price-grid">
        {plans.map((plan) => (
          <div className="price-card" key={plan.title}>
            <div className="illustration">📸</div>
            <h3>{plan.title}</h3>
            <p>Lorem Ipsum Dolores Sonte</p>
            <p>Songe Lorem Ipsum Dol</p>
            <p>Digital Photography Awards</p>
            <h4>{plan.price}</h4>
            <button>Choose This Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;