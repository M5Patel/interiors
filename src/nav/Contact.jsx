import React from "react";
import "../navcss/Contact.css";
import Footer from "../Footer";

const Contact = () => {
  return (
    <div className="back">
      <section className="contact-section">
        <h2>
          Leave your contact details <br />
          and tell us about yourself
        </h2>

        <form className="contact-form">
          <label>Name*</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email*</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Message</label>
          <textarea placeholder="Write your message here..." rows="5"></textarea>

          <p className="privacy-text">
            By clicking "Submit" button you agree with our{" "}
            <span className="policy">Privacy policy</span>
          </p>

          <button className="btn" type="submit">
            Submit
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
