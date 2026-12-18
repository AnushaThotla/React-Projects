import React from "react";
import "./App.css";

function TeamCard({ image, name, description }) {
  return (
    <div className="team-card">
      <img src={image} alt={name} className="profile-img" />

      <h3>{name}</h3>

      <p>{description}</p>

      <div className="social">
        <a href="https://linkedin.com" target="_blank">in</a>
        <a href="https://x.com" target="_blank">𝕏</a>
      </div>

      <button onClick={() => alert("Thank you! We will contact you.")}>
        Book a call
      </button>
    </div>
  );
}

function App() {
  const employees = [
    {
      id: 1,
      image: "/images/person1.jpg",
      name: "Shashwat Panigrahi",
      description:
        "Building cutting-edge AI solutions for the real estate industry."
    },
    {
      id: 2,
      image: "/images/person2.jpg",
      name: "Samuel E Katsaros",
      description:
        "Managing financial operations and driving sustainable growth."
    },
    {
      id: 3,
      image: "/images/person3.jpg",
      name: "Yusuf Fakhriddinov",
      description:
        "Leading the vision and strategy for revolutionizing real estate with AI."
    }
  ];

  return (
    <div className="website">

      <nav className="navbar">
        <h2>BRIX</h2>

        <div className="nav-links">
          <a href="#team">What We Do</a>
          <a href="#team">Pricing</a>
          <a href="#team">Our Team</a>
        </div>

        <button className="demo-btn">Try Demo ↗</button>
      </nav>

      <section className="team-section" id="team">

        <h2>Team</h2>

        <div className="team-container">
          {employees.map((employee) => (
            <TeamCard
              key={employee.id}
              image={employee.image}
              name={employee.name}
              description={employee.description}
            />
          ))}
        </div>

      </section>

    </div>
  );
}

export default App;