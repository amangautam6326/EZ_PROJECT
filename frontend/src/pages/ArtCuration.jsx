import React from "react";
import bg from "../assets/BG.png";
import navbar from "../assets/Navbar.png";
import artImage from "../assets/cec40e7abca7eb13399fe7dd7dd65485a0511b2b.jpg";
import blueStroke from "../assets/Vector.png";
import orangeArrow from "../assets/Vector 5.png";
import icon1 from "../assets/Art Curation Icons 01.svg";
import icon2 from "../assets/Art Curation Icons 02.svg";
import icon3 from "../assets/Art Curation Icons 03.svg";
import icon4 from "../assets/Art Curation Icons 04.svg";

const ArtCuration = () => {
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
        fontFamily: "'Instrument Sans', sans-serif",
      }}
    >
      {/* ===== Navbar ===== */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          paddingTop: "1.2rem",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 2,
        }}
      >
        <img
          src={navbar}
          alt="Navbar"
          style={{
            width: "100%",
            maxWidth: "1920px",
            height: "auto",
            objectFit: "cover",
          }}
        />
      </div>

      {/* ===== Page Content ===== */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexWrap: "wrap",
          width: "100%",
          paddingTop: "8rem",
          paddingInline: "6%",
          boxSizing: "border-box",
          position: "relative",
          gap: "3rem",
        }}
      >
        {/* Left Section (Image + Back) */}
        <div
          style={{
            flex: "0 1 35%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: "1.5rem",
            textAlign: "center",
          }}
        >
          {/* Back Button */}
          <div
            style={{
              alignSelf: "flex-start",
              marginLeft: "1rem",
              color: "#F15D2B",
              fontFamily: "'Halant', serif",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span
              style={{
                border: "1.5px solid #F15D2B",
                borderRadius: "50%",
                padding: "2px 8px",
                fontSize: "12px",
              }}
            >
              ←
            </span>
            Back
          </div>

          {/* Art Image (Updated Full Photo) */}
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "8px",
              boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
              overflow: "hidden",
              padding: "10px",
              width: "fit-content",
            }}
          >
            <img
              src={artImage}
              alt="Art Curation Event"
              style={{
                width: "350px",
                height: "auto",
                borderRadius: "6px",
                marginBottom: "8px",
              }}
            />
            <p
              style={{
                fontFamily: "'Halant', serif",
                color: "#0F3255",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              Art Curation
            </p>
          </div>
        </div>

        {/* Right Section (Text Content) */}
        <div
          style={{
            flex: "0 1 45%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            textAlign: "left",
            gap: "1rem",
            maxWidth: "500px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Halant', serif",
              fontSize: "22px",
              color: "#0F3255",
              fontWeight: 500,
              lineHeight: "1.5",
            }}
          >
            “V take art where it belongs, to the people.” – Vernita Verma
          </h2>

          <img
            src={blueStroke}
            alt="Blue Stroke"
            style={{
              width: "220px",
              marginBottom: "10px",
            }}
          />

          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "15px",
              color: "#252729",
              lineHeight: "1.7",
            }}
          >
            Art isn’t meant to sit on distant walls – it’s meant to breathe, to
            travel, to belong. Through every festival, every performance, and
            every gathering, we help stories find their stage and their people.
          </p>

          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "15px",
              color: "#252729",
              lineHeight: "1.7",
            }}
          >
            V curates:
          </p>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "15px",
              color: "#0F3255",
              lineHeight: "1.8",
              fontWeight: 500,
            }}
          >
            <li>• Art Festivals</li>
            <li>• Live Performances</li>
            <li>• Community Events</li>
            <li>• Cultural Storytelling</li>
          </ul>

          {/* Explore Section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "8px",
              color: "#F15D2B",
              fontFamily: "'Halant', serif",
              fontWeight: 500,
              marginTop: "1rem",
              cursor: "pointer",
            }}
          >
            <span>Explore Now</span>
            <img
              src={orangeArrow}
              alt="Arrow"
              style={{
                width: "70px",
                height: "auto",
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== Decorative Icons (Bottom Section) ===== */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "6%",
          right: "6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: 0.9,
        }}
      >
        <img src={icon1} alt="Icon 1" style={{ width: "42px" }} />
        <img src={icon2} alt="Icon 2" style={{ width: "42px" }} />
        <img src={icon3} alt="Icon 3" style={{ width: "42px" }} />
        <img src={icon4} alt="Icon 4" style={{ width: "42px" }} />
      </div>

      {/* ===== Responsive ===== */}
      <style>
        {`
          @media (max-width: 1024px) {
            h2 {
              font-size: 20px !important;
            }
          }

          @media (max-width: 768px) {
            div[style*="flex-wrap"] {
              flex-direction: column-reverse !important;
              text-align: center !important;
              align-items: center !important;
            }
            img[alt="Art Curation Event"] {
              width: 280px !important;
            }
            h2 {
              text-align: center !important;
              font-size: 18px !important;
            }
            ul {
              text-align: left !important;
            }
            div[style*="Explore Now"] {
              justify-content: center !important;
            }
          }

          @media (max-width: 480px) {
            img[alt="Blue Stroke"] {
              width: 150px !important;
            }
            img[alt="Arrow"] {
              width: 50px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default ArtCuration;
