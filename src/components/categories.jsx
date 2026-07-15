const categories = [
  {
    title: "Nature Pic Contest",
    count: "126",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Random Pic Contest",
    count: "116",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
  },
  {
    title: "Portrait Pic Contest",
    count: "164",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  },
  {
    title: "Space Pic Contest",
    count: "135",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
];

function Categories() {
  return (
    <section className="section">
      <div className="section-title-row">
        <div>
          <small>OUR CATEGORIES</small>
          <h2>
            Check Out <span>Popular</span> Contest <span>Categories</span>
          </h2>
        </div>
        <button className="blue-btn">Discover All Categories</button>
      </div>

      <div className="category-grid">
        {categories.map((item) => (
          <div className="category-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>
              <span>{item.count}</span> Available Contests
            </p>
            <img src={item.image} alt={item.title} />
            <button>Browse {item.title}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;