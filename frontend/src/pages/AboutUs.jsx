import React, { useEffect } from "react";
import NavbarImg from "../assets/Navbar.png";
import LogosArc from "../assets/Group 10.png";
import Mountain from "../assets/OBJECTS.png";
import BG from "../assets/BG.png";

const AboutUs = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .aboutus-container {
        position: relative;
        width: 100%;
        min-height: 100vh;
        background-image: url('${BG}');
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        font-family: 'Poppins', sans-serif;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* ===== Navbar ===== */
      .navbar {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 50px;
      }

      .navbar img {
        width: 100%;
        height: auto;
      }

      /* ===== Text Section ===== */
      .text-section {
        text-align: center;
        margin-top: 70px;
        max-width: 800px;
      }

      .text-section h2 {
        font-size: 22px;
        color: #1e1e1e;
        margin-bottom: 15px;
        font-weight: 500;
      }

      .text-section p {
        font-size: 15px;
        line-height: 1.7;
        color: #555;
      }

      /* ===== Quote Box ===== */
      .quote-box {
        margin-top: 50px;
        border: 2px solid #2b3b8f;
        padding: 25px 30px;
        max-width: 700px;
        text-align: center;
        background: rgba(255, 255, 255, 0.6);
      }

      .quote-box p {
        font-family: 'Brush Script MT', cursive;
        font-size: 24px;
        color: #2b3b8f;
        line-height: 1.5;
      }

      /* ===== Stats Section ===== */
      .stats {
        display: flex;
        justify-content: center;
        gap: 80px;
        margin-top: 60px;
        flex-wrap: wrap;
        text-align: center;
      }

      .stat-item h3 {
        font-size: 42px;
        color: #2b3b8f;
        font-weight: 600;
      }

      .stat-item p {
        color: #aa3c32;
        font-weight: 500;
        font-size: 15px;
        margin-top: 5px;
      }

      /* ===== Logos Arc ===== */
      .logos-arc {
        display: flex;
        justify-content: center;
        margin-top: 40px;
      }

      .logos-arc img {
        width: 75%;
        max-width: 850px;
        opacity: 0.9;
      }

      /* ===== Mountain Image ===== */
      .mountain-art {
        position: absolute;
        bottom: 0;
        right: 120px;
        width: 260px;
        opacity: 0.9;
      }

      /* ===== Responsive Design ===== */
      @media (max-width: 1024px) {
        .quote-box {
          max-width: 600px;
        }

        .mountain-art {
          right: 40px;
          width: 200px;
        }
      }

      @media (max-width: 768px) {
        .text-section {
          margin-top: 100px;
          padding: 0 20px;
        }

        .quote-box p {
          font-size: 20px;
        }

        .stats {
          gap: 40px;
        }

        .mountain-art {
          display: none;
        }

        .logos-arc img {
          width: 90%;
        }
      }

      @media (max-width: 480px) {
        .text-section h2 {
          font-size: 18px;
        }

        .text-section p {
          font-size: 13px;
        }

        .quote-box {
          margin-top: 40px;
          padding: 15px;
        }

        .quote-box p {
          font-size: 18px;
        }

        .stat-item h3 {
          font-size: 30px;
        }

        .stat-item p {
          font-size: 13px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="aboutus-container">
      {/* Navbar */}
      <div className="navbar">
        <img src={NavbarImg} alt="navbar" />
      </div>

      {/* Text Section */}
      <div className="text-section">
        <h2>A montage of familiar faces and names.</h2>
        <p>
          Some stories come from the biggest names. Others begin with bold,
          rising voices. We’ve been fortunate to walk alongside both –
          listening, creating, and building stories that matter.
        </p>
      </div>

      {/* Quote Box */}
      <div className="quote-box">
        <p>
          Every project is more than just a brief – it’s a new chapter waiting
          to be written. Together, we’ve crafted tales that inspire, connect,
          and endure.
        </p>
      </div>

      {/* Stats Section */}
      <div className="stats">
        <div className="stat-item">
          <h3>85+</h3>
          <p>Projects</p>
        </div>
        <div className="stat-item">
          <h3>50+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item">
          <h3>10+</h3>
          <p>Experts Team</p>
        </div>
      </div>

      {/* Logos Arc */}
      <div className="logos-arc">
        <img src={LogosArc} alt="logos" />
      </div>

      {/* Mountain Art */}
      <img src={Mountain} alt="mountain" className="mountain-art" />
    </div>
  );
};

export default AboutUs;
