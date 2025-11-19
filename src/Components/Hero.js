import React, { useState, useEffect } from "react";
import "./Hero.css";
import profile from "../profile.jpg";

// ROLES FOR TYPING ANIMATION
const roles = [
  "DevOps Engineer",
  "AWS Engineer",
  "Full-Stack Developer",
  "SRE Engineer",
  "Freelancer"
];

export default function Hero() {

  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setDisplayText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 60 : 80);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="hero-container">

      {/* LEFT SECTION */}
      <div className="hero-left">
        <div className="hero-content">
          <p className="hello">Hi,</p>

          <h1 className="title">
            I am <span className="gradient-name">Mohammed</span>
          </h1>

          <h2 className="typing-line">
            I am a <span className="typing-role">{displayText}</span>
          </h2>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="hero-right">

        {/* PROFILE PHOTO */}
        <img src={profile} alt="profile" className="about-photo" />

        {/* ABOUT */}
        <h1 className="about-title">
          About <span className="highlight">Me</span>
        </h1>

        <p className="about-text">
          I am a DevOps and AWS engineer passionate about automation, cloud infrastructure 
          and stable production environments. I enjoy designing systems that are fast, scalable 
          and easy to maintain, while ensuring reliability and security at every stage.
        </p>

        {/* ACCORDION START */}
        <div className="accordion" id="mainAccordion">

          {/* SKILLS ACCORDION */}
          <div className="accordion-item custom-acc-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed custom-acc-btn"
                data-bs-toggle="collapse" data-bs-target="#skillsAcc">
                Skills
              </button>
            </h2>

            <div id="skillsAcc" className="accordion-collapse collapse">
              <div className="accordion-body custom-acc-body">
                
                <strong>DevOps:  </strong>  
                Git, Jenkins, Docker, Kubernetes, Terraform  
                <br /><br />

                <strong>AWS Cloud:  </strong>  
                EC2, VPC, IAM, S3, Load Balancing, Auto Scaling, RDS  
                <br /><br />

                <strong>Programming:  </strong>  
                Java (OOPs), JavaScript  
                <br /><br />

                <strong>Frontend:  </strong>  
                HTML5, CSS, Bootstrap, React.js  
                <br /><br />

                <strong>Backend:  </strong>  
                Spring Boot  
                <br /><br />

                <strong>Databases:  </strong>  
                MySQL, MongoDB  

              </div>
            </div>
          </div>

          {/* EDUCATION ACCORDION */}
          <div className="accordion-item custom-acc-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed custom-acc-btn"
                data-bs-toggle="collapse" data-bs-target="#eduAcc">
                Education
              </button>
            </h2>

            <div id="eduAcc" className="accordion-collapse collapse">
              <div className="accordion-body custom-acc-body">
                <strong>Bachelor of Engineering (CSE)</strong> —  
                Vidya Vardhaka College, Mysuru (2023–2026), CGPA: 8.05  
                <br /><br />

                <strong>Diploma in Computer Science</strong> —  
                D. Banumaiah’s Polytechnic (2020–2023), CGPA: 9.2  
                <br /><br />

                <strong>SSLC</strong> —  
                Andalus English School — 77%
              </div>
            </div>
          </div>

          {/* CERTIFICATIONS ACCORDION */}
          <div className="accordion-item custom-acc-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed custom-acc-btn"
                data-bs-toggle="collapse" data-bs-target="#certAcc">
                Certifications
              </button>
            </h2>

            <div id="certAcc" className="accordion-collapse collapse">
              <div className="accordion-body custom-acc-body">

                <strong>DevOps Mastery Certification</strong> — KodeKloud  
                <br /><br />

                <strong>AWS Cloud Practitioner (Foundational)</strong> — AWS  
                <br /><br />

                {/* <strong>Google Cloud Certification</strong> — Google Cloud Platform */}

              </div>
            </div>
          </div>

          {/* CONTACT ACCORDION */}
          <div className="accordion-item custom-acc-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed custom-acc-btn"
                data-bs-toggle="collapse" data-bs-target="#contactAcc">
                Contact
              </button>
            </h2>

            <div id="contactAcc" className="accordion-collapse collapse">
  <div className="accordion-body custom-acc-body">

    📞 <strong>Phone:</strong> 
    <a href="tel:7795268082" className="contact-link">7795268082</a>
    <br /><br />

    📧 <strong>Email:</strong>
    <a href="mailto:mohammed03074@gmail.com" className="contact-link">
      mohammed03074@gmail.com
    </a>
    <br /><br />

    🌐 <strong>GitHub:</strong>
    <a 
      href="https://github.com/mrmohammed05" 
      target="_blank" 
      rel="noreferrer" 
      className="contact-link"
    >
      github.com/mrmohammed05
    </a>
    <br /><br />

    🔗 <strong>LinkedIn:</strong>
    <a 
      href="https://www.linkedin.com/in/mr-mohammed05/" 
      target="_blank" 
      rel="noreferrer" 
      className="contact-link"
    >
      linkedin.com/in/mr-mohammed05
    </a>

  </div>
</div>

          </div>

        </div>
        {/* ACCORDION END */}

      </div>
    </section>
  );
}
