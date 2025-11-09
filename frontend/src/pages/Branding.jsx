import React from "react";
import bg from "../assets/BG.png";
import navbar from "../assets/Navbar.png";
import brandingImage from "../assets/eddabacf32297fad130b8e7652ffb27a72377b2f.png";
import blueStroke from "../assets/Vector.png";
import orangeArrow from "../assets/Vector 5.png";
import icon1 from "../assets/Branding Vector 01.svg";
import icon2 from "../assets/Branding Vector 02.svg";
import icon3 from "../assets/Branding Vector 03.svg";
import icon4 from "../assets/Branding Vector 04.svg";

const Branding = () => {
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

          {/* Branding Image */}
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
              src={brandingImage}
              alt="Branding Service"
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
              Branding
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
            “A brand is a voice, and a product is a souvenir.” – Lisa Gansky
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
            A brand isn’t just what you see – it’s what you remember, what you
            carry home, and what you trust. We shape brands that people remember,
            return to, and fall in love with.
          </p>

          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "15px",
              color: "#252729",
              lineHeight: "1.7",
            }}
          >
            V creates:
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
            <li>• Branding & Communication</li>
            <li>• Market Mapping</li>
            <li>• Content Management</li>
            <li>• Social Media Management</li>
            <li>• Rebranding</li>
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
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.querySelector("img").style.transform =
                "translateX(5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.querySelector("img").style.transform =
                "translateX(0)")
            }
          >
            <span>Explore Now</span>
            <img
              src={orangeArrow}
              alt="Arrow"
              style={{
                width: "70px",
                height: "auto",
                transition: "transform 0.3s ease",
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
            img[alt="Branding Service"] {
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

export default Branding;
