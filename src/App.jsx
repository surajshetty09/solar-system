import { useState, useEffect, useRef } from "react";
import "./App.css";

const PLANETS = [
  {
    id: "sun",
    name: "Sun",
    size: 80,
    color: "#FDB813",
    glow: "#FF8C00",
    orbitRadius: 0,
    speed: 0,
    description: "The heart of our solar system — a massive star whose gravity binds everything together. Its core reaches 15 million°C, fusing hydrogen into helium and releasing the energy that powers all life on Earth.",
    facts: ["Age: 4.6 billion years", "Diameter: 1.39 million km", "Surface Temp: 5,500°C", "Distance from Earth: 149.6M km"],
    emoji: "☀️",
  },
  {
    id: "mercury",
    name: "Mercury",
    size: 14,
    color: "#B5B5B5",
    glow: "#8A8A8A",
    orbitRadius: 110,
    speed: 4.74,
    description: "The smallest planet and closest to the Sun, Mercury has almost no atmosphere, causing extreme temperature swings from -180°C at night to 430°C during the day.",
    facts: ["Orbit: 88 Earth days", "Diameter: 4,879 km", "Moons: 0", "Gravity: 3.7 m/s²"],
    emoji: "🪨",
  },
  {
    id: "venus",
    name: "Venus",
    size: 22,
    color: "#E8C07D",
    glow: "#D4A843",
    orbitRadius: 160,
    speed: 3.5,
    description: "Venus is the hottest planet despite not being closest to the Sun. Its thick CO₂ atmosphere creates a runaway greenhouse effect, making surface temperatures a scorching 465°C.",
    facts: ["Orbit: 225 Earth days", "Diameter: 12,104 km", "Moons: 0", "Surface Temp: 465°C"],
    emoji: "🌋",
  },
  {
    id: "earth",
    name: "Earth",
    size: 24,
    color: "#4B9CD3",
    glow: "#2E86AB",
    orbitRadius: 215,
    speed: 2.98,
    description: "Our pale blue dot — the only known harbor of life in the universe. Earth's magnetic field, liquid water, and oxygen-rich atmosphere make it uniquely habitable.",
    facts: ["Orbit: 365.25 days", "Diameter: 12,742 km", "Moons: 1", "Life: Yes! 🌿"],
    emoji: "🌍",
  },
  {
    id: "mars",
    name: "Mars",
    size: 18,
    color: "#C1440E",
    glow: "#A0330A",
    orbitRadius: 270,
    speed: 2.41,
    description: "The Red Planet — a cold desert world with the tallest volcano (Olympus Mons) and deepest canyon (Valles Marineris) in the solar system. A prime candidate for future human colonization.",
    facts: ["Orbit: 687 Earth days", "Diameter: 6,779 km", "Moons: 2", "Temp: -60°C avg"],
    emoji: "🔴",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    size: 60,
    color: "#C88B3A",
    glow: "#A06820",
    orbitRadius: 360,
    speed: 1.31,
    description: "The king of planets — a gas giant so massive it contains more than twice the mass of all other planets combined. Its Great Red Spot is a storm larger than Earth, raging for 350+ years.",
    facts: ["Orbit: 12 Earth years", "Diameter: 139,820 km", "Moons: 95", "Day: 10 hours"],
    emoji: "🌀",
  },
  {
    id: "saturn",
    name: "Saturn",
    size: 52,
    color: "#E4D191",
    glow: "#C8B060",
    orbitRadius: 460,
    speed: 0.97,
    description: "Saturn's iconic ring system — made of ice and rock particles — stretches 282,000 km but is only ~1km thick. So light it would float in water.",
    facts: ["Orbit: 29 Earth years", "Diameter: 116,460 km", "Moons: 146", "Rings: 7 main"],
    emoji: "💫",
    hasRings: true,
  },
  {
    id: "uranus",
    name: "Uranus",
    size: 36,
    color: "#7DE8E8",
    glow: "#4EC9C9",
    orbitRadius: 550,
    speed: 0.68,
    description: "Uranus rotates on its side with a tilt of 97.77°, likely from an ancient collision. Its blue-green hue comes from methane in its atmosphere absorbing red light.",
    facts: ["Orbit: 84 Earth years", "Diameter: 50,724 km", "Moons: 27", "Tilt: 97.77°"],
    emoji: "🔵",
  },
  {
    id: "neptune",
    name: "Neptune",
    size: 34,
    color: "#3F54BA",
    glow: "#2A3B99",
    orbitRadius: 630,
    speed: 0.54,
    description: "The windiest planet — Neptune's storms reach 2,100 km/h. Despite never being visible to the naked eye, its existence was mathematically predicted before it was ever observed.",
    facts: ["Orbit: 165 Earth years", "Diameter: 49,244 km", "Moons: 16", "Winds: 2,100 km/h"],
    emoji: "🌊",
  },
];

function StarField() {
  const stars = Array.from({ length: 200 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="star-field">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function OrbitRing({ radius }) {
  const size = radius * 2;
  return (
    <div
      className="orbit-ring"
      style={{
        width: size,
        height: size,
        marginLeft: -radius,
        marginTop: -radius,
      }}
    />
  );
}

function Planet({ planet, isSelected, onClick, isPaused }) {
  const angle = useRef(Math.random() * 360);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const rafRef = useRef();
  const lastTimeRef = useRef(null);

  useEffect(() => {
    if (planet.orbitRadius === 0) return;

    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        angle.current = (angle.current + (planet.speed * delta) / 5000) % 360;
      }

      const rad = (angle.current * Math.PI) / 180;
      setPos({
        x: Math.cos(rad) * planet.orbitRadius,
        y: Math.sin(rad) * planet.orbitRadius,
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused, planet]);

  if (planet.orbitRadius === 0) {
    return (
      <div className="planet-wrapper sun-wrapper" onClick={() => onClick(planet)}>
        <div
          className={`planet sun-planet ${isSelected ? "selected" : ""}`}
          style={{
            width: planet.size,
            height: planet.size,
            background: `radial-gradient(circle at 35% 35%, #FFF176, ${planet.color}, ${planet.glow})`,
            boxShadow: `0 0 40px 20px ${planet.glow}60, 0 0 80px 40px ${planet.color}30`,
          }}
        />
        <span className="planet-label">{planet.name}</span>
      </div>
    );
  }

  return (
    <div
      className={`planet-wrapper ${isSelected ? "selected-wrapper" : ""}`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
      }}
      onClick={() => onClick(planet)}
    >
      {planet.hasRings && (
        <div
          className="saturn-rings"
          style={{
            width: planet.size * 2.4,
            height: planet.size * 0.5,
          }}
        />
      )}
      <div
        className={`planet ${isSelected ? "selected" : ""}`}
        style={{
          width: planet.size,
          height: planet.size,
          background: `radial-gradient(circle at 35% 35%, ${planet.color}ee, ${planet.glow})`,
          boxShadow: `0 0 ${planet.size * 0.5}px ${planet.size * 0.2}px ${planet.glow}50`,
        }}
      />
      <span className="planet-label">{planet.name}</span>
    </div>
  );
}

function InfoPanel({ planet, onClose }) {
  if (!planet) return null;
  return (
    <div className="info-panel">
      <button className="close-btn" onClick={onClose}>✕</button>
      <div className="info-emoji">{planet.emoji}</div>
      <h2 className="info-name">{planet.name}</h2>
      <p className="info-desc">{planet.description}</p>
      <div className="info-facts">
        {planet.facts.map((f, i) => (
          <div key={i} className="fact-chip">{f}</div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="app">
      <StarField />

      <header className="header">
        <div className="header-title">
          <span className="title-small">INTERACTIVE</span>
          <h1 className="title-main">Solar System</h1>
        </div>
        <button
          className={`pause-btn ${isPaused ? "paused" : ""}`}
          onClick={() => setIsPaused((p) => !p)}
        >
          {isPaused ? "▶ Resume" : "⏸ Pause"}
        </button>
      </header>

      <div className="hint">
        <span>Click any planet to explore</span>
      </div>

      <div className="orrery-container">
        <div className="orrery">
          {PLANETS.filter((p) => p.orbitRadius > 0).map((p) => (
            <OrbitRing key={`orbit-${p.id}`} radius={p.orbitRadius} />
          ))}
          {PLANETS.map((p) => (
            <Planet
              key={p.id}
              planet={p}
              isSelected={selected?.id === p.id}
              onClick={setSelected}
              isPaused={isPaused}
            />
          ))}
        </div>
      </div>

      {selected && <InfoPanel planet={selected} onClose={() => setSelected(null)} />}

      <footer className="footer">
        <span>Built with React · Distances not to scale</span>
      </footer>
    </div>
  );
}
