import React from "react";
import bg from "../assets/BG.png";
import mandala from "../assets/Hero Mandala.png";
import logo from "../assets/logo.png";

// Load Google Fonts dynamically
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Island+Moments&family=Halant&family=Instrument+Sans&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const Hero = () => {
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        overflow: "hidden",
        backgroundColor: "#fdf7f5",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
      }}
    >
      {/* ===== Navbar ===== */}
      <nav
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.2rem 4%",
          position: "absolute",
          top: 0,
          left: 0,
          boxSizing: "border-box",
        }}
      >
        <img src={logo} alt="V Films Logo" style={{ width: "120px" }} />

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            fontFamily: "'Instrument Sans', sans-serif",
            fontSize: "15px",
            color: "#0F3255",
            margin: 0,
            flexWrap: "wrap",
          }}
        >
          <li style={{ cursor: "pointer" }}>Services</li>
          <li style={{ cursor: "pointer" }}>Their Stories</li>
          <li style={{ cursor: "pointer" }}>Our Story</li>
          <li style={{ cursor: "pointer" }}>Varnan</li>
          <li>
            <button
              style={{
                backgroundColor: "#F15D2B",
                color: "white",
                border: "none",
                padding: "0.5rem 1.2rem",
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight: "500",
                fontSize: "14px",
              }}
            >
              Let’s Talk
            </button>
          </li>
        </ul>
      </nav>

      {/* ===== Hero Content ===== */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          width: "100%",
          height: "100%",
          flexWrap: "wrap",
          paddingTop: "5rem",
          paddingInline: "5%",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        {/* Left Side (Mandala + Logo) */}
        <div
          style={{
            flex: "0 1 40%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            minWidth: "300px",
            height: "auto",
          }}
        >
          {/* Mandala background */}
          <img
            src={mandala}
            alt="Mandala"
            style={{
              position: "absolute",
              width: "100%",
              maxWidth: "400px",
              height: "auto",
              opacity: 0.25,
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
          {/* Logo on top */}
          <img
            src={logo}
            alt="V Films Logo"
            style={{
              width: "160px",
              zIndex: 1,
              position: "relative",
            }}
          />
        </div>

        {/* Right Side (Text) */}
        <div
          style={{
            flex: "0 1 50%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <h1
            style={{
              fontFamily: "'Island Moments', cursive",
              fontSize: "clamp(36px, 5vw, 80px)",
              color: "#0F3255",
              fontWeight: 400,
              lineHeight: "110%",
              margin: 0,
            }}
          >
            Varnan is where stories find
            <br />
            their voice and form
          </h1>

          <div
            style={{
              color: "#F15D2B",
              fontFamily: "'Halant', serif",
              fontSize: "clamp(20px, 2vw, 36px)",
              fontWeight: 400,
              lineHeight: "100%",
              display: "flex",
              gap: "0.4rem",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "0.5rem",
            }}
          >
            <span>Films</span>
            <span>.</span>
            <span>Brands</span>
            <span>.</span>
            <span>Art</span>
          </div>

          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 18px)",
              fontWeight: 400,
              lineHeight: "1.5",
              color: "#252729",
              maxWidth: "480px",
              textAlign: "center",
              marginTop: "0.3rem",
            }}
          >
            Since 2009, V’ve been telling stories – stories of people, their
            journeys, and the places that shape them. Some begin in polished
            boardrooms, others in humble village squares. But every story starts
            the same way – by listening with intention. V believes it takes
            trust, patience, and an eye for the unseen to capture what truly
            matters. V doesn’t just tell stories — V honors them.
          </p>
        </div>
      </div>

      {/* ===== Responsive tweaks ===== */}
      <style>
        {`
          @media (max-width: 1024px) {
            nav ul {
              gap: 1rem !important;
              font-size: 14px !important;
            }
          }

          @media (max-width: 900px) {
            nav {
              flex-direction: column !important;
              padding: 1rem 2rem !important;
            }
            nav ul {
              justify-content: center !important;
              flex-wrap: wrap !important;
              text-align: center !important;
            }
          }

          @media (max-width: 700px) {
            div[style*="Mandala"] {
              min-width: 240px !important;
            }
            img[alt="Mandala"] {
              max-width: 280px !important;
              opacity: 0.3 !important;
            }
            h1 {
              font-size: 36px !important;
              line-height: 110% !important;
            }
            p {
              font-size: 14px !important;
              padding: 0 1rem !important;
            }
            div[style*="Halant"] {
              font-size: 26px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Hero;
