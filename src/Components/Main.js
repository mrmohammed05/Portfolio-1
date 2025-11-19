import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaInstagram } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Hero from "./Hero";

export default function Main() {
  return (
    <div>
      {/* NAVBAR */}
      <nav style={styles.navbar} className="navbar navbar-expand-lg px-4 py-3">
        <div className="d-flex flex-column">
          <h3 style={styles.brand}>Mohammed.</h3>
          <span style={styles.phone}>7795268082</span>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuItems"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="menuItems">
          <div className="d-flex flex-column flex-lg-row gap-3 mt-3 mt-lg-0">
            <div className="d-flex flex-column flex-lg-row gap-3">

              <a href="https://github.com/mrmohammed05" style={styles.iconBox} target="_blank" rel="noreferrer">
                <FaGithub size={22} color="#ffffff" />
              </a>

              <a href="https://www.linkedin.com/in/mr-mohammed05/" style={styles.iconBox} target="_blank" rel="noreferrer">
                <FaLinkedin size={22} color="#ffffff" />
              </a>

              <a href="https://x.com/mrmohammed04?s=21" style={styles.iconBox} target="_blank" rel="noreferrer">
                <FaTwitter size={22} color="#ffffff" />
              </a>

              {/* INSTAGRAM */}
              <a 
                href="https://www.instagram.com/mr_mohammed_05/" 
                style={styles.iconBox} 
                target="_blank" 
                rel="noreferrer"
              >
                <FaInstagram size={22} color="#ffffff" />
              </a>

              <a href="mailto:mohammed03074@gmail.com" style={styles.iconBox}>
                <FaEnvelope size={22} color="#ffffff" />
              </a>

            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <Hero />
    </div>
  );
}

const styles = {
  navbar: {
    background: "linear-gradient(90deg,#000,#222,#555,#777)",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
  },
  brand: { color: "#fff", fontWeight: "700", fontSize: "22px", margin: 0 },
  phone: { color: "#ccc", fontSize: "14px", marginTop: "3px" },
  iconBox: {
    background: "rgba(255,255,255,0.12)",
    padding: "10px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "45px",
    height: "45px",
  },
};
