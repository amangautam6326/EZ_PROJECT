import React, { useState } from "react";
import "./Contact.css";
import BG from "../assets/BG.png";
import Navbar from "../assets/Navbar.png";
import TopVector from "../assets/Vector (1).png";      // top-right mandala
import BottomVector from "../assets/Footer Vector.png"; // bottom-left mandala

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simple email regex for validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");

    // Frontend validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatusMessage("⚠️ Please fill all required fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatusMessage("⚠️ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("API Response:", data);
        setStatusMessage("✅ Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatusMessage("❌ Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatusMessage("⚠️ Network error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="contact-container"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="navbar">
        <img src={Navbar} alt="V Films Navbar" />
      </div>

      {/* Mandala corner designs */}
      <img src={TopVector} alt="top-right decoration" className="vector-top" />
      <img src={BottomVector} alt="bottom-left decoration" className="vector-bottom" />

      <div className="contact-content">
        <div className="contact-left">
          <p>
            Whether you have an idea in mind or simply want to explore how V can
            work with you — we’re only a message away.
            <br />
            <br />
            Let’s catch up over coffee or a call.
            <br />
            Great stories always begin with a good conversation.
          </p>
        </div>

        <div className="contact-right">
          <h2>Join the Story</h2>
          <p>Ready to bring your vision to life? Let’s talk.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your name*"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email*"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your message*"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>

          {statusMessage && (
            <p className="status-message">{statusMessage}</p>
          )}

          <div className="contact-info">
            <a href="mailto:venita@vmanfilms.co.in">venita@vmanfilms.co.in</a>
            <span>|</span>
            <span>+91 98736 84567</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
