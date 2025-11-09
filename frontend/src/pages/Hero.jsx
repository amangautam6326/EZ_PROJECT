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
      {/* ===== Simplified Navbar (Logo + Hamburger) ===== */}
      <nav
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 5%",
          position: "absolute",
          top: 0,
          left: 0,
          boxSizing: "border-box",
          background: "transparent",
        }}
      >
        {/* Left side: Logo */}
        <img
          src={logo}
          alt="V Films Logo"
          style={{
            width: "120px",
            height: "auto",
            cursor: "pointer",
          }}
        />

        {/* Right side: Hamburger Icon */}
        <div
          style={{
            width: "32px",
            height: "32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "3px",
              backgroundColor: "#0F3255",
              borderRadius: "3px",
            }}
          ></div>
          <div
            style={{
              width: "28px",
              height: "3px",
              backgroundColor: "#0F3255",
              borderRadius: "3px",
            }}
          ></div>
        </div>
      </nav>

      {/* ===== Hero Section Content ===== */}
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
        {/* Left Side (Mandala + Logo Overlay) */}
        <div
          style={{
            flex: "0 1 40%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            minWidth: "300px",
          }}
        >
          <img
            src={mandala}
            alt="Mandala"
            style={{
              position: "absolute",
              width: "100%",
              maxWidth: "400px",
              opacity: 0.25,
              zIndex: 0,
            }}
          />
          <img
            src={logo}
            alt="V Films Logo"
            style={{
              width: "160px",
              position: "relative",
              zIndex: 1,
            }}
          />
        </div>

        {/* Right Side (Text Content) */}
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

      {/* ===== Responsive Tweaks ===== */}
      <style>
        {`
          @media (max-width: 1024px) {
            nav {
              padding: 1rem 3%;
            }
            nav img {
              width: 100px !important;
            }
          }

          @media (max-width: 768px) {
            nav {
              padding: 1rem 2rem !important;
            }
            h1 {
              font-size: 36px !important;
              line-height: 110% !important;
            }
            p {
              font-size: 14px !important;
              padding: 0 1rem !important;
            }
          }

          @media (max-width: 480px) {
            nav img {
              width: 80px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Hero;
