import React from "react";
import bg from "../assets/BG.png";
import logo from "../assets/logo.png";
import indiaGate from "../assets/indiagate.png";
import silhouettes from "../assets/silhoutes.svg";
import paperClip from "../assets/Scroll.png";
import noteTexture from "../assets/notetexture.png";
import groupArrow from "../assets/Group 2.svg";

// Load fonts
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Instrument+Sans&family=Island+Moments&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const About = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#fdf7f5",
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 3rem",
          position: "absolute",
          top: 0,
        }}
      >
        <img src={logo} alt="V Films Logo" style={{ width: "130px" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#0F3255",
            }}
          ></span>
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#0F3255",
            }}
          ></span>
        </div>
      </nav>

      {/* Main Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          flexWrap: "wrap",
          paddingTop: "8rem",
          paddingInline: "5%",
          width: "100%",
          boxSizing: "border-box",
          gap: "2rem",
        }}
      >
        {/* Left Side - Sticky Note */}
        <div
          style={{
            position: "relative",
            flex: "1 1 350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            minWidth: "300px",
          }}
        >
          <img
            src={noteTexture}
            alt="Paper background"
            style={{
              position: "absolute",
              width: "330px",
              height: "auto",
              zIndex: 0,
              filter: "brightness(1.05)",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              width: "300px",
              padding: "1.5rem",
              backgroundColor: "rgba(253, 244, 230, 0.9)",
              boxShadow: "4px 4px 8px rgba(0,0,0,0.1)",
              borderRadius: "6px",
              transform: "rotate(-3deg)",
              textAlign: "left",
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "16px",
              color: "#252729",
              lineHeight: "1.5",
            }}
          >
            <img
              src={paperClip}
              alt="Paperclip"
              style={{
                position: "absolute",
                top: "-25px",
                right: "15px",
                width: "50px",
                transform: "rotate(20deg)",
              }}
            />
            <p>
              Some craft films. Some build brands. Some curate art. We bring it
              all together – a collective of storytellers driven by one belief:
              every project deserves to be more than just a message, it should
              become a masterpiece.
            </p>
            <p style={{ marginTop: "10px" }}>
              From first spark to final frame, from raw ideas to timeless
              visuals – we shape stories that stay with you.
            </p>
          </div>
        </div>

        {/* Right Side - Team Illustration */}
        <div
          style={{
            flex: "1 1 500px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            textAlign: "center",
            minWidth: "300px",
          }}
        >
          {/* Silhouettes */}
          <div style={{ position: "relative", maxWidth: "600px" }}>
            <img
              src={silhouettes}
              alt="Team silhouettes"
              style={{ width: "100%", opacity: 0.95 }}
            />

            {/* Labels */}
            <p
              style={{
                position: "absolute",
                top: "-35px",
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: "'Island Moments', cursive",
                fontSize: "28px",
                color: "#0F3255",
              }}
            >
              Film Makers
            </p>
            <p
              style={{
                position: "absolute",
                bottom: "5%",
                left: "0",
                transform: "translateX(-40%) rotate(-5deg)",
                fontFamily: "'Island Moments', cursive",
                fontSize: "26px",
                color: "#0F3255",
              }}
            >
              Branding Experts
            </p>
            <p
              style={{
                position: "absolute",
                bottom: "5%",
                right: "0",
                transform: "translateX(40%) rotate(5deg)",
                fontFamily: "'Island Moments', cursive",
                fontSize: "26px",
                color: "#0F3255",
              }}
            >
              Art Curators
            </p>

            {/* Optional group arrow */}
            <img
              src={groupArrow}
              alt="Decorative arrows"
              style={{
                position: "absolute",
                width: "100%",
                top: "15%",
                left: "0",
                opacity: 0.4,
              }}
            />
          </div>

          {/* Portfolio Button */}
          <p
            style={{
              marginTop: "2rem",
              fontFamily: "'Instrument Sans', sans-serif",
              color: "#252729",
              fontSize: "18px",
            }}
          >
            Take a closer look at the stories V bring to life.
          </p>
          <button
            style={{
              marginTop: "0.5rem",
              backgroundColor: "#F15D2B",
              color: "#fff",
              border: "none",
              padding: "0.7rem 1.5rem",
              borderRadius: "25px",
              cursor: "pointer",
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "16px",
            }}
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* India Gate Illustration */}
      <img
        src={indiaGate}
        alt="India Gate"
        style={{
          position: "absolute",
          bottom: "20px",
          left: "5%",
          width: "130px",
          opacity: 0.35,
        }}
      />

      {/* Responsive Adjustments */}
      <style>
        {`
          @media (max-width: 900px) {
            nav {
              padding: 1rem 2rem !important;
            }
            nav img {
              width: 100px !important;
            }
            div[style*="rotate(-3deg)"] {
              transform: rotate(0deg) !important;
              width: 90% !important;
            }
          }

          @media (max-width: 600px) {
            p {
              font-size: 14px !important;
            }
            h1 {
              font-size: 28px !important;
            }
            img[alt="Team silhouettes"] {
              max-width: 90% !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default About;