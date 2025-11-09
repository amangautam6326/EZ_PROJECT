import React, { useMemo, useState } from "react";

/* ===== Shared Assets (Same BG everywhere) ===== */
import BG from "../assets/BG.png";

/* Navbar / Brand */
import logo from "../assets/logo.png";

/* Hero */
import mandalaHero from "../assets/Hero Mandala.png";

/* About (sticky note) */
import indiaGate from "../assets/indiagate.png";
import silhouettes from "../assets/silhoutes.svg";
import paperClip from "../assets/Scroll.png";
import noteTexture from "../assets/notetexture.png";
import groupArrow from "../assets/Group 2.svg";

/* Services (overview cards) */
import navbarImg from "../assets/Navbar.png";              // decorative bars used in mocks (kept as a visual strip above sections)
import vectorUnderline from "../assets/Vector 5.svg";
import footerWave from "../assets/Frame 33.svg";
import tapeImg from "../assets/Tape.png";
import filmCardImg from "../assets/Film Production.png";
import brandingCardImg from "../assets/Branding.png";
import artCardImg from "../assets/Art Curation.png";

/* Services → Film Production block */
import blueStroke from "../assets/Vector.png";
import orangeArrow from "../assets/Vector 5.png";
import filmPhoto from "../assets/0b27aabfc93a8bb314e02bc9066808118c13e474.png";
import cam1 from "../assets/Camera 01.svg";
import cam2 from "../assets/Camera 02.svg";
import cam3 from "../assets/Camera 03.svg";
import cam4 from "../assets/Camera 04.svg";

/* Services → Branding block */
import brandingPhoto from "../assets/eddabacf32297fad130b8e7652ffb27a72377b2f.png";
import b1 from "../assets/Branding Vector 01.svg";
import b2 from "../assets/Branding Vector 02.svg";
import b3 from "../assets/Branding Vector 03.svg";
import b4 from "../assets/Branding Vector 04.svg";

/* Services → Art Curation block */
import artPhoto from "../assets/cec40e7abca7eb13399fe7dd7dd65485a0511b2b.jpg";
import a1 from "../assets/Art Curation Icons 01.svg";
import a2 from "../assets/Art Curation Icons 02.svg";
import a3 from "../assets/Art Curation Icons 03.svg";
import a4 from "../assets/Art Curation Icons 04.svg";

/* Portfolio (highlight reel) */
import filmFrame from "../assets/Subtract (1).png";
import filmCamera from "../assets/Cam Group.svg";
import mandalaCorner from "../assets/Vector.png";

/* Contact */
import TopVector from "../assets/Vector (1).png";
import BottomVector from "../assets/Footer Vector.png";

/* Load fonts once */
const ensureFonts = () => {
  if (!document.querySelector('link[data-vman-fonts]')) {
    const link = document.createElement("link");
    link.setAttribute("data-vman-fonts", "1");
    link.href =
      "https://fonts.googleapis.com/css2?family=Island+Moments&family=Halant:wght@400;500;600&family=Instrument+Sans:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
};

const Home = () => {
  useMemo(ensureFonts, []);

  /* ===== Smooth scroll helper ===== */
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ===== Contact form state ===== */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const onChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusMessage("⚠️ Please fill all required fields.");
      return;
    }
    if (!validateEmail(formData.email)) {
      setStatusMessage("⚠️ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatusMessage("✅ Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatusMessage("❌ Submission failed. Please try again.");
      }
    } catch {
      setStatusMessage("⚠️ Network error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Instrument Sans', sans-serif",
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#fdf7f5",
      }}
    >
      {/* ===== Sticky Navbar (Open navigation style, smooth scroll) ===== */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          padding: "1rem 4%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backdropFilter: "saturate(140%) blur(6px)",
          background: "rgba(253,247,245,0.6)",
          zIndex: 50,
        }}
      >
        <img
          src={logo}
          alt="V Films Logo"
          style={{ width: 110, cursor: "pointer" }}
          onClick={() => scrollTo("hero")}
        />

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "1.5rem",
            margin: 0,
            padding: 0,
            alignItems: "center",
            color: "#0F3255",
            flexWrap: "wrap",
            fontSize: 15,
          }}
        >
          <li style={{ cursor: "pointer" }} onClick={() => scrollTo("about")}>
            About
          </li>
          <li style={{ cursor: "pointer" }} onClick={() => scrollTo("aboutus")}>
            About Us
          </li>
          <li style={{ cursor: "pointer" }} onClick={() => scrollTo("services")}>
            Services
          </li>
          <li style={{ cursor: "pointer" }} onClick={() => scrollTo("portfolio")}>
            Portfolio
          </li>
          <li style={{ cursor: "pointer" }} onClick={() => scrollTo("contact")}>
            Contact
          </li>
          <li>
            <button
              onClick={() => scrollTo("contact")}
              style={{
                backgroundColor: "#F15D2B",
                color: "#fff",
                border: "none",
                padding: ".5rem 1.1rem",
                borderRadius: 20,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Let’s Talk
            </button>
          </li>
        </ul>
      </nav>

      {/* Spacer for sticky navbar */}
      <div style={{ height: 80 }} />

      {/* ===================== 1) HERO ===================== */}
      <section id="hero" style={{ position: "relative", minHeight: "92vh" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            alignItems: "center",
            width: "100%",
            minHeight: "92vh",
            flexWrap: "wrap",
            padding: "2rem 5%",
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          {/* Left: Mandala + Logo */}
          <div
            style={{
              flex: "0 1 40%",
              minWidth: 280,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              marginBottom: 20,
            }}
          >
            <img
              src={mandalaHero}
              alt="Mandala"
              style={{
                position: "absolute",
                width: "100%",
                maxWidth: 420,
                opacity: 0.25,
                pointerEvents: "none",
              }}
            />
            <img src={logo} alt="V Films" style={{ width: 160, zIndex: 1 }} />
          </div>

          {/* Right: Text */}
          <div
            style={{
              flex: "0 1 50%",
              minWidth: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem",
              justifyContent: "center",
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
                display: "flex",
                gap: ".4rem",
                alignItems: "center",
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
                fontSize: "clamp(14px, 1.2vw, 18px)",
                lineHeight: 1.55,
                color: "#252729",
                maxWidth: 520,
                margin: 0,
              }}
            >
              Since 2009, V’ve been telling stories – stories of people, their
              journeys, and the places that shape them. Some begin in polished
              boardrooms, others in humble village squares. But every story
              starts the same way – by listening with intention. V honors them.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== 2) ABOUT ===================== */}
      <section
        id="about"
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          gap: "2rem",
          padding: "4rem 5% 2rem",
          flexWrap: "wrap",
        }}
      >
        {/* Sticky note */}
        <div
          style={{
            position: "relative",
            flex: "1 1 350px",
            minWidth: 300,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src={noteTexture}
            alt="Paper background"
            style={{
              position: "absolute",
              width: 330,
              filter: "brightness(1.05)",
            }}
          />
          <div
            style={{
              position: "relative",
              width: 300,
              padding: "1.5rem",
              backgroundColor: "rgba(253, 244, 230, 0.9)",
              boxShadow: "4px 4px 8px rgba(0,0,0,0.1)",
              borderRadius: 6,
              transform: "rotate(-3deg)",
              textAlign: "left",
              color: "#252729",
              lineHeight: 1.5,
            }}
          >
            <img
              src={paperClip}
              alt="Paperclip"
              style={{
                position: "absolute",
                top: -25,
                right: 15,
                width: 50,
                transform: "rotate(20deg)",
              }}
            />
            <p>
              Some craft films. Some build brands. Some curate art. We bring it
              all together – a collective of storytellers driven by one belief:
              every project deserves to be more than just a message; it should
              become a masterpiece.
            </p>
            <p style={{ marginTop: 10 }}>
              From first spark to final frame, from raw ideas to timeless
              visuals – we shape stories that stay with you.
            </p>
          </div>
        </div>

        {/* Team silhouettes */}
        <div
          style={{
            flex: "1 1 520px",
            minWidth: 300,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            position: "relative",
          }}
        >
          <div style={{ position: "relative", width: "100%", maxWidth: 600 }}>
            <img
              src={silhouettes}
              alt="Team silhouettes"
              style={{ width: "100%", opacity: 0.95 }}
            />
            <p
              style={{
                position: "absolute",
                top: -35,
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: "'Island Moments', cursive",
                fontSize: 28,
                color: "#0F3255",
              }}
            >
              Film Makers
            </p>
            <p
              style={{
                position: "absolute",
                bottom: "5%",
                left: 0,
                transform: "translateX(-40%) rotate(-5deg)",
                fontFamily: "'Island Moments', cursive",
                fontSize: 26,
                color: "#0F3255",
              }}
            >
              Branding Experts
            </p>
            <p
              style={{
                position: "absolute",
                bottom: "5%",
                right: 0,
                transform: "translateX(40%) rotate(5deg)",
                fontFamily: "'Island Moments', cursive",
                fontSize: 26,
                color: "#0F3255",
              }}
            >
              Art Curators
            </p>
            <img
              src={groupArrow}
              alt="Arrows"
              style={{
                position: "absolute",
                width: "100%",
                top: "15%",
                left: 0,
                opacity: 0.4,
              }}
            />
          </div>

          <p style={{ marginTop: "1.6rem", color: "#252729", fontSize: 18 }}>
            Take a closer look at the stories V bring to life.
          </p>
          <button
            onClick={() => scrollTo("portfolio")}
            style={{
              background: "#F15D2B",
              color: "#fff",
              border: "none",
              padding: ".7rem 1.4rem",
              borderRadius: 25,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            View Portfolio
          </button>
        </div>

        {/* India Gate */}
        <img
          src={indiaGate}
          alt="India Gate"
          style={{
            position: "relative",
            width: 130,
            opacity: 0.35,
            marginTop: 24,
          }}
        />
      </section>

      {/* ===================== 3) ABOUT US ===================== */}
      <section
        id="aboutus"
        style={{
          textAlign: "center",
          padding: "2.5rem 5% 0",
        }}
      >
        {/* Decorative navbar image strip (optional visual) */}
        <img
          src={navbarImg}
          alt="Decor strip"
          style={{ width: "100%", height: "auto", marginBottom: 10 }}
        />

        <div style={{ maxWidth: 820, margin: "1.5rem auto 0" }}>
          <h2 style={{ fontSize: 22, color: "#1e1e1e", fontWeight: 500 }}>
            A montage of familiar faces and names.
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#555" }}>
            Some stories come from the biggest names. Others begin with bold, rising voices.
            We’ve been fortunate to walk alongside both – listening, creating, and building
            stories that matter.
          </p>
        </div>

        <div
          style={{
            margin: "1.8rem auto 0",
            border: "2px solid #2b3b8f",
            maxWidth: 720,
            padding: "22px 26px",
            background: "rgba(255,255,255,0.6)",
          }}
        >
          <p
            style={{
              fontFamily: "'Halant', serif",
              fontStyle: "italic",
              color: "#2b3b8f",
              fontSize: 20,
              lineHeight: 1.6,
            }}
          >
            Every project is more than just a brief – it’s a new chapter waiting to be written.
            Together, we’ve crafted tales that inspire, connect, and endure.
          </p>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 60,
            flexWrap: "wrap",
            marginTop: 40,
          }}
        >
          {[
            { n: "85+", t: "Projects" },
            { n: "50+", t: "Happy Clients" },
            { n: "10+", t: "Experts Team" },
          ].map((s) => (
            <div key={s.t} style={{ textAlign: "center" }}>
              <h3 style={{ fontSize: 42, color: "#2b3b8f", margin: 0 }}>{s.n}</h3>
              <p style={{ color: "#aa3c32", fontWeight: 600, marginTop: 6 }}>{s.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== 4) SERVICES (overview) ===================== */}
      <section id="services" style={{ textAlign: "center", padding: "3rem 5% 2rem", position: "relative" }}>
        {/* optional visual bar */}
        <img src={navbarImg} alt="Strip" style={{ width: "100%", height: "auto" }} />

        <div style={{ marginTop: 30 }}>
          <h2 style={{ fontSize: 26, fontWeight: 600, color: "#0F3255", marginBottom: 8 }}>
            The storyboard reveals the breadth of our craft.
          </h2>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img
              src={vectorUnderline}
              alt="Underline"
              style={{
                width: 280,
                transform: "scaleY(1.2)",
                filter:
                  "brightness(0) saturate(100%) invert(34%) sepia(82%) saturate(456%) hue-rotate(340deg) brightness(92%) contrast(89%)",
                opacity: 0.85,
              }}
            />
          </div>
        </div>

        {/* Cards (non-clickable, just visual) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 40,
            flexWrap: "wrap",
            marginTop: 50,
          }}
        >
          {[
            { title: "Film Production", image: filmCardImg, rotate: "-3deg" },
            { title: "Branding", image: brandingCardImg, rotate: "1deg" },
            { title: "Art Curation", image: artCardImg, rotate: "3deg" },
          ].map((c) => (
            <div
              key={c.title}
              style={{
                width: 300,
                background: "#fff",
                borderRadius: 10,
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                padding: 12,
                position: "relative",
                transform: `rotate(${c.rotate})`,
              }}
            >
              <img
                src={tapeImg}
                alt="Tape"
                style={{
                  position: "absolute",
                  top: -40,
                  left: "28%",
                  width: 140,
                  transform: "rotate(-5deg)",
                }}
              />
              <img
                src={c.image}
                alt={c.title}
                style={{ width: "100%", borderRadius: 8 }}
              />
              <p style={{ marginTop: 10, fontSize: 18, color: "#0F3255", fontWeight: 600 }}>
                {c.title}
              </p>
            </div>
          ))}
        </div>

        {/* Decorative footer wave for the section */}
        <img
          src={footerWave}
          alt="Footer"
          style={{ width: "100%", height: "auto", marginTop: 40 }}
        />
      </section>

      {/* ======= Services – Film Production block (inline) ======= */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "3rem",
          padding: "2.5rem 6%",
          flexWrap: "wrap",
        }}
      >
        {/* Left image card */}
        <div style={{ flex: "0 1 360px", textAlign: "center" }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              padding: 10,
              display: "inline-block",
            }}
          >
            <img
              src={filmPhoto}
              alt="Film Production"
              style={{ width: 340, borderRadius: 6 }}
            />
            <p
              style={{
                fontFamily: "'Halant', serif",
                color: "#0F3255",
                fontSize: 16,
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              Film Production
            </p>
          </div>
        </div>

        {/* Text */}
        <div style={{ flex: "0 1 520px", maxWidth: 520 }}>
          <h3
            style={{
              fontFamily: "'Halant', serif",
              color: "#0F3255",
              fontSize: 22,
              fontWeight: 500,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            “Filmmaking is a chance to live many lifetimes.” – Robert Altman
          </h3>

          <img src={blueStroke} alt="Blue Stroke" style={{ width: 220, margin: "10px 0" }} />

          <p style={{ color: "#252729", lineHeight: 1.7 }}>
            Who says films are just an escape? We see them as a way to live many
            lives – to feel, to explore, and to tell stories that stay. And with
            each film, we carry new memories and new reasons to keep creating.
          </p>

          <p style={{ color: "#252729", lineHeight: 1.7, marginBottom: 8 }}>
            V crafts:
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#0F3255", fontWeight: 600 }}>
            <li>• Documentaries</li>
            <li>• Corporate Videos</li>
            <li>• 2D Animation Videos</li>
            <li>• 3D Animation Videos</li>
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#F15D2B", marginTop: 12 }}>
            <span>Explore Now</span>
            <img src={orangeArrow} alt="Arrow" style={{ width: 70 }} />
          </div>
        </div>

        {/* Bottom icons */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 6%",
            marginTop: 10,
          }}
        >
          {[cam1, cam2, cam3, cam4].map((i, idx) => (
            <img key={idx} src={i} alt={`cam-${idx}`} style={{ width: 42 }} />
          ))}
        </div>
      </section>

      {/* ======= Services – Branding block (inline) ======= */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "3rem",
          padding: "2.5rem 6%",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "0 1 360px", textAlign: "center" }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              padding: 10,
              display: "inline-block",
            }}
          >
            <img
              src={brandingPhoto}
              alt="Branding Service"
              style={{ width: 340, borderRadius: 6 }}
            />
            <p
              style={{
                fontFamily: "'Halant', serif",
                color: "#0F3255",
                fontSize: 16,
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              Branding
            </p>
          </div>
        </div>

        <div style={{ flex: "0 1 520px", maxWidth: 520 }}>
          <h3
            style={{
              fontFamily: "'Halant', serif",
              color: "#0F3255",
              fontSize: 22,
              fontWeight: 500,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            “A brand is a voice, and a product is a souvenir.” – Lisa Gansky
          </h3>

          <img src={blueStroke} alt="Blue Stroke" style={{ width: 220, margin: "10px 0" }} />

          <p style={{ color: "#252729", lineHeight: 1.7 }}>
            A brand isn’t just what you see – it’s what you remember, what you
            carry home, and what you trust. We shape brands that people remember,
            return to, and fall in love with.
          </p>

          <p style={{ color: "#252729", lineHeight: 1.7, marginBottom: 8 }}>
            V creates:
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#0F3255", fontWeight: 600 }}>
            <li>• Branding & Communication</li>
            <li>• Market Mapping</li>
            <li>• Content Management</li>
            <li>• Social Media Management</li>
            <li>• Rebranding</li>
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#F15D2B", marginTop: 12 }}>
            <span>Explore Now</span>
            <img src={orangeArrow} alt="Arrow" style={{ width: 70 }} />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 6%",
            marginTop: 10,
          }}
        >
          {[b1, b2, b3, b4].map((i, idx) => (
            <img key={idx} src={i} alt={`brand-${idx}`} style={{ width: 42 }} />
          ))}
        </div>
      </section>

      {/* ======= Services – Art Curation block (inline) ======= */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "3rem",
          padding: "2.5rem 6%",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "0 1 360px", textAlign: "center" }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              padding: 10,
              display: "inline-block",
            }}
          >
            <img src={artPhoto} alt="Art Curation Event" style={{ width: 340, borderRadius: 6 }} />
            <p
              style={{
                fontFamily: "'Halant', serif",
                color: "#0F3255",
                fontSize: 16,
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              Art Curation
            </p>
          </div>
        </div>

        <div style={{ flex: "0 1 520px", maxWidth: 520 }}>
          <h3
            style={{
              fontFamily: "'Halant', serif",
              color: "#0F3255",
              fontSize: 22,
              fontWeight: 500,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            “V take art where it belongs, to the people.” – Vernita Verma
          </h3>

          <img src={blueStroke} alt="Blue Stroke" style={{ width: 220, margin: "10px 0" }} />

          <p style={{ color: "#252729", lineHeight: 1.7 }}>
            Art isn’t meant to sit on distant walls – it’s meant to breathe, to
            travel, to belong. Through every festival, every performance, and
            every gathering, we help stories find their stage and their people.
          </p>

          <p style={{ color: "#252729", lineHeight: 1.7, marginBottom: 8 }}>
            V curates:
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#0F3255", fontWeight: 600 }}>
            <li>• Art Festivals</li>
            <li>• Live Performances</li>
            <li>• Community Events</li>
            <li>• Cultural Storytelling</li>
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#F15D2B", marginTop: 12 }}>
            <span>Explore Now</span>
            <img src={orangeArrow} alt="Arrow" style={{ width: 70 }} />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 6%",
            marginTop: 10,
          }}
        >
          {[a1, a2, a3, a4].map((i, idx) => (
            <img key={idx} src={i} alt={`art-${idx}`} style={{ width: 42 }} />
          ))}
        </div>
      </section>

      {/* ===================== 5) PORTFOLIO ===================== */}
      <section id="portfolio" style={{ padding: "3rem 5% 2rem", position: "relative" }}>
        {/* optional strip */}
        <img src={navbarImg} alt="Strip" style={{ width: "100%", height: "auto" }} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
            paddingTop: "1rem",
          }}
        >
          <img
            src={filmCamera}
            alt="Film Camera Illustration"
            style={{ width: 170, opacity: 0.38 }}
          />

          <div style={{ textAlign: "center", maxWidth: 760 }}>
            <h2 style={{ fontFamily: "'Halant', serif", fontSize: 28, color: "#0F3255", marginBottom: 6 }}>
              The Highlight Reel
            </h2>
            <p style={{ color: "#252729", marginBottom: 14 }}>Watch the magic we’ve captured.</p>

            <div style={{ position: "relative", width: "100%", maxWidth: 700, margin: "0 auto" }}>
              <img src={filmFrame} alt="Film Frame" style={{ width: "100%", borderRadius: 8 }} />
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "75%",
                  height: "60%",
                  borderRadius: 8,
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
                  style={{ border: "none" }}
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        <img
          src={mandalaCorner}
          alt="Mandala Corner"
          style={{ position: "absolute", bottom: 0, right: 0, width: 220, opacity: 0.3 }}
        />
      </section>

      {/* ===================== 6) CONTACT (last) ===================== */}
      <section
        id="contact"
        style={{
          position: "relative",
          padding: "4rem 6% 6rem",
          overflow: "hidden",
        }}
      >
        {/* decorative corners */}
        <img
          src={TopVector}
          alt="top-right decoration"
          style={{ position: "absolute", top: 0, right: 0, width: 260, opacity: 0.9, zIndex: 0 }}
        />
        <img
          src={BottomVector}
          alt="bottom-left decoration"
          style={{ position: "absolute", bottom: 0, left: 0, width: 260, opacity: 0.9, zIndex: 0 }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "2rem",
            flexWrap: "wrap",
            position: "relative",
            zIndex: 1,
            marginTop: 10,
          }}
        >
          <div style={{ flex: "1 1 360px", maxWidth: 460 }}>
            <p style={{ lineHeight: 1.8, color: "#333", fontSize: 15 }}>
              Whether you have an idea in mind or simply want to explore how V can
              work with you — we’re only a message away.
              <br />
              <br />
              Let’s catch up over coffee or a call.
              <br />
              Great stories always begin with a good conversation.
            </p>
          </div>

          <div style={{ flex: "1 1 460px", maxWidth: 520 }}>
            <h2 style={{ fontSize: 24, fontWeight: 600, color: "#2b3b8f", margin: 0 }}>
              Join the Story
            </h2>
            <p style={{ fontSize: 15, color: "#444", marginTop: 6, marginBottom: 16 }}>
              Ready to bring your vision to life? Let’s talk.
            </p>

            <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                type="text"
                name="name"
                placeholder="Your name*"
                value={formData.name}
                onChange={onChange}
                style={fieldStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Your email*"
                value={formData.email}
                onChange={onChange}
                style={fieldStyle}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={onChange}
                style={fieldStyle}
              />
              <textarea
                name="message"
                placeholder="Your message*"
                rows={4}
                value={formData.message}
                onChange={onChange}
                style={{ ...fieldStyle, resize: "vertical" }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: 140,
                  background: "#aa3c32",
                  color: "#fff",
                  padding: "10px 12px",
                  border: "none",
                  borderRadius: 5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>

            {statusMessage && (
              <p style={{ marginTop: 14, fontSize: 15, color: "#2b3b8f", fontWeight: 600 }}>
                {statusMessage}
              </p>
            )}

            <div style={{ marginTop: 20, fontSize: 14, color: "#aa3c32" }}>
              <a href="mailto:venita@vmanfilms.co.in" style={{ color: "#aa3c32", textDecoration: "none" }}>
                venita@vmanfilms.co.in
              </a>
              <span style={{ margin: "0 8px" }}>|</span>
              <span>+91 98736 84567</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======= Responsive tweaks (scoped) ======= */}
      <style>
        {`
          @media (max-width: 1024px) {
            nav img { width: 95px !important; }
            nav ul { gap: 1rem !important; }
          }
          @media (max-width: 768px) {
            nav { padding: .8rem 4% !important; }
            nav ul { font-size: 14px !important; }
          }
          @media (max-width: 600px) {
            nav ul { display: none !important; } /* keep mobile minimal; logo remains */
          }
        `}
      </style>
    </div>
  );
};

const fieldStyle = {
  padding: "10px 12px",
  border: "1.5px solid #ccc",
  borderRadius: 5,
  fontSize: 14,
  outline: "none",
  background: "rgba(255,255,255,0.9)",
};

export default Home;
