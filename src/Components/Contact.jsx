import React from "react";
import { Link,useLocation } from "react-router-dom";
import "./Contact.css";
import "./Styles.css";

const Contact = () => {
   const location = useLocation();
    const course = location.state?.course;
  return (
    <>
    <div className="head">
      <Link to="/">Main</Link> 
      <Link to="/home" state={{ course: "good morning"}}>Home</Link>
      <Link to="/about"  state={{ course: "CSE"}}>About</Link>
      <Link to="/contact" state={{ course: "CSE"}}>Contact</Link>
      <br></br>
    </div>
    <h1>This is the Contact page</h1>
    <p>Im belongs to -----  {location.state?.course}</p>
    <div className="contact-page">
    
      
      <div className="contact-container">
        {/* Profile Card */}
        <div className="contact-card profile-card">
          <img
            src="photo1.jpg"
            alt="Profile"
            className="profile-img"
          />
          <h2>Srishanth</h2>
          <p className="role">Computer Science Student</p>
        </div>

        {/* Contact Info */}
        <div className="contact-card info-card">
          <h2>Contact Information</h2>

          <div className="info-item">
            <span>📧</span>
            <p>srishanth@example.com</p>
          </div>

          <div className="info-item">
            <span>📞</span>
            <p>+91 9390887528</p>
          </div>

          <div className="info-item">
            <span>🆔</span>
            <p>ID: CSE2025</p>
          </div>

          <div className="info-item">
            <span>📍</span>
            <p>K.l university,vijayawada,India</p>
          </div>
        </div>

        {/* Message Box */}
        <div className="contact-card message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Contact;