import React from "react";

// Importing provided assets
import bg from "../assets/BG.png";
import logo from "../assets/logo.png";
import filmFrame from "../assets/Subtract (1).png";
import filmCamera from "../assets/Cam Group.svg";
import mandalaBorder from "../assets/Vector.png";

// Load fonts dynamically
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Halant&family=Instrument+Sans&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const Portfolio = () => {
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
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* ===== Navbar ===== */}
      <nav
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 3rem",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <img src={logo} alt="V Films Logo" style={{ width: "120px" }} />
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

      {/* ===== Main Section ===== */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          flexWrap: "wrap",
          paddingTop: "8rem",
          paddingBottom: "2rem",
        }}
      >
        {/* Left camera art */}
        <div
          style={{
            flex: "0 1 25%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minWidth: "200px",
          }}
        >
          <img
            src={filmCamera}
            alt="Film Camera Illustration"
            style={{
              width: "180px",
              opacity: 0.4,
            }}
          />
        </div>

        {/* Center content */}
        <div
          style={{
            flex: "0 1 60%",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            minWidth: "300px",
            padding: "0 1rem",
          }}
        >
          <h2
            style={{
              fontFamily: "'Halant', serif",
              fontSize: "28px",
              color: "#0F3255",
              marginBottom: "0.3rem",
            }}
          >
            The Highlight Reel
          </h2>
          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "16px",
              color: "#252729",
              marginBottom: "1rem",
            }}
          >
            Watch the magic we’ve captured.
          </p>

          {/* Film Frame Container */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "650px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* Film frame background */}
            <img
              src={filmFrame}
              alt="Film Frame"
              style={{
                width: "100%",
                height: "auto",
                zIndex: 0,
                position: "relative",
                borderRadius: "8px",
              }}
            />

            {/* Embedded Video */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "75%",
                height: "60%",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              }}
            >
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/ScMzIvxBSi4"
                title="Highlight Reel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  border: "none",
                  borderRadius: "8px",
                }}
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Mandala bottom-right */}
      <img
        src={mandalaBorder}
        alt="Mandala Corner"
        style={{
          position: "absolute",
          bottom: "0",
          right: "0",
          width: "220px",
          opacity: 0.3,
        }}
      />

      {/* ===== Responsive Styles ===== */}
      <style>
        {`
          @media (max-width: 1024px) {
            h2 {
              font-size: 24px !important;
            }
            iframe {
              height: 280px !important;
            }
          }

          @media (max-width: 768px) {
            nav {
              padding: 1rem 2rem !important;
            }
            nav img {
              width: 100px !important;
            }
            iframe {
              height: 220px !important;
            }
            img[alt="Film Camera Illustration"] {
              width: 140px !important;
              opacity: 0.3 !important;
            }
          }

          @media (max-width: 480px) {
            h2 {
              font-size: 20px !important;
            }
            p {
              font-size: 14px !important;
            }
            iframe {
              height: 180px !important;
            }
            img[alt="Film Frame"] {
              width: 100% !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Portfolio;
