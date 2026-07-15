const winners = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    participants: "96 Participants",
    pictures: "410 Pictures",
  },
  {
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    participants: "74 Participants",
    pictures: "284 Pictures",
  },
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    participants: "88 Participants",
    pictures: "320 Pictures",
  },
];

function PreviousContests() {
  return (
    <section className="previous">
      <small>CLOSED PHOTOGRAPHY CONTESTS</small>
      <h2>
        Previous Contests With Handpicked <span>Winners</span>
      </h2>

      <div className="winner-grid">
        {winners.map((winner, index) => (
          <div className="winner-card" key={index}>
            <img src={winner.image} />
            <div className="winner-info">
              <div>
                <strong>{winner.participants}</strong>
                <p>Number Of Artists</p>
              </div>
              <div>
                <strong>{winner.pictures}</strong>
                <p>Submitted Pics</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="outline-btn">Browse Open Contests</button>
    </section>
  );
}

export default PreviousContests;