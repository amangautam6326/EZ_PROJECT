
import React from "react";
import bgImage from "../assets/BG.png";
import navbarImg from "../assets/Navbar.png";
import vectorImg from "../assets/Vector 5.svg";
import footerImg from "../assets/Frame 33.svg";
import tapeImg from "../assets/Tape.png";
import filmImg from "../assets/Film Production.png";
import brandingImg from "../assets/Branding.png";
import artImg from "../assets/Art Curation.png";

const Services = () => {
  const cards = [
    { title: "Film Production", image: filmImg, rotate: "-3deg" },
    { title: "Branding", image: brandingImg, rotate: "1deg" },
    { title: "Art Curation", image: artImg, rotate: "3deg" },
  ];

  return (
    <div
      style={{
        ...styles.container,
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Navbar (full-width) */}
      <div style={styles.navbarWrapper}>
        <img src={navbarImg} alt="Navbar" style={styles.navbar} />
      </div>

      {/* Heading Section */}
      <div style={styles.headingSection}>
        <h2 style={styles.heading}>
          The storyboard reveals the breadth of our craft.
        </h2>
        <div style={styles.vectorWrapper}>
          <img src={vectorImg} alt="Underline" style={styles.vector} />
        </div>
      </div>

      {/* Card Section */}
      <div style={styles.cardContainer}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              transform: `rotate(${card.rotate})`,
            }}
          >
            <img src={tapeImg} alt="Tape" style={styles.tape} />
            <img src={card.image} alt={card.title} style={styles.image} />
            <p style={styles.caption}>{card.title}</p>
          </div>
        ))}
      </div>

      {/* Footer Decoration */}
      <img src={footerImg} alt="Footer" style={styles.footer} />
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Instrument Sans', sans-serif",
    minHeight: "100vh",
    width: "100%",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    paddingBottom: "140px",
  },

  navbarWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: "0",
    left: "0",
  },

  navbar: {
    width: "100%",
    maxWidth: "1920px",
    height: "auto",
    objectFit: "cover",
  },

  headingSection: {
    marginTop: "150px",
    position: "relative",
    display: "inline-block",
  },

  heading: {
    fontSize: "26px",
    fontWeight: 600,
    color: "#0F3255",
    marginBottom: "10px",
  },

  vectorWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  vector: {
    width: "280px",
    height: "auto",
    filter: "brightness(0) saturate(100%) invert(34%) sepia(82%) saturate(456%) hue-rotate(340deg) brightness(92%) contrast(89%)",
    opacity: 0.8,
    transform: "scaleY(1.2)", // Slightly thickens the underline
  },

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "50px",
    flexWrap: "wrap",
    marginTop: "70px",
  },

  card: {
    width: "300px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    padding: "12px",
    position: "relative",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },

  tape: {
    position: "absolute",
    top: "-45px",
    left: "28%",
    width: "150px", // Increased tape size
    height: "auto",
    transform: "rotate(-5deg)",
    zIndex: 1,
  },

  image: {
    width: "100%",
    height: "auto",
    borderRadius: "8px",
  },

  caption: {
    marginTop: "10px",
    fontSize: "18px",
    color: "#0F3255",
    fontWeight: 600,
  },

  footer: {
    position: "absolute",
    bottom: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    maxWidth: "1920px",
    height: "auto",
  },
};

export default Services;

