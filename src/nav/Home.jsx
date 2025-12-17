import React from "react";
import Designer from "../img/designer.avif";
import Himg from "../img/homeimg.png";
import Box1 from "../img/box1.png";
import Box2 from "../img/box2.png";
import Box3 from "../img/box3.jpg";
import Box4 from "../img/box4.jpg";
import P1 from "../img/p1.avif";
import P2 from "../img/p2.avif";
import P3 from "../img/p3.avif";
import F1 from "../img/f1.png";
import F2 from "../img/f2.png";
import F3 from "../img/f3.png";
import Make from "../img/make.avif";
import K1 from "../img/k1.avif";
import K2 from "../img/k2.avif";
import K3 from "../img/k3.avif";
import Parlex from "../img/parallex.png";
import "../navcss/Home.css";
const Home = () => {
  return (
    <div>
      <div className="imtxt">
        <img src={Himg} alt="homeimg" />
        <h1 className="text">
          LUXURY WITH <br /> COMFORT
        </h1>
      </div>

      <section className="boxes-section">
        <div>
          <p className="line">
            Explore our comprehensive <br /> interior design services
          </p>
        </div>

        <div className="boxes">
          <div className="box">
            <img src={Box1} alt="hover-img" className="hover-img" />
            <p>
              We craft unique design projects that blend your style and
              preferences with creativity.
            </p>
          </div>

          <div className="box">
            <img src={Box2} alt="hover-img" className="hover-img" />
            <p>
              Realistic 3D visualizations to help you see your future interior.
            </p>
          </div>

          <div className="box">
            <img src={Box3} alt="hover-img" className="hover-img" />
            <p>
              Perfect furniture and decor selection that matches your interior
              theme.
            </p>
          </div>

          <div className="box">
            <img src={Box4} alt="hover-img" className="hover-img" />
            <p>
              Expert guidance at each stage to finish the project perfectly.
            </p>
          </div>
        </div>
      </section>

      <div className="inter">
        <div className="inter-img-box">
          <img src={Designer} alt="img" className="intpic" />
        </div>

        <div className="intext">
          <h2>TIMELESS DESIGN, THOUGHTFUL SPACES</h2>
          <p>
            At Interior Design by Jonathan Clarker, we create refined interiors
            designed for modern living. Every space we craft balances beauty,
            comfort, and functionality. With a passion for detail, we transform
            ordinary rooms into extraordinary experiences. Your vision becomes
            our blueprint — elevated with timeless design.
          </p>
        </div>
      </div>

      <div
        className="parallax"
        style={{ backgroundImage: `url(${Parlex})` }}
      ></div>

      <div className="projects">
        <div className="lefttext">
          MORE THAN <br /> MEETS THE EYE
        </div>

        <div className="righttext">
          We take pride in our diverse portfolio, showcasing a range of unique
          and sophisticated interiors. Each project reflects our commitment to
          creativity, quality, and client satisfaction.
        </div>
      </div>

      <div className="boximg">
        <div className="card">
          <div className="imgBox">
            <img src={P1} alt="img" />
          </div>
          <h3>Project 01</h3>
          <p>Urban Oasis Apartment</p>
        </div>

        <div className="card">
          <div className="imgBox">
            <img src={P2} alt="img" />
          </div>
          <h3>Project 02</h3>
          <p>Modern Cozy Home</p>
        </div>

        <div className="card">
          <div className="imgBox">
            <img src={P3} alt="img" />
          </div>
          <h3>Project 03</h3>
          <p>Modern Restaurant</p>
        </div>
      </div>

      <section className="services-section">
        <div className="title">
          <h1>OUR SERVICES</h1>
          <p>From concept to completion, we handle it all</p>
        </div>

        <div className="service-row">
          <div className="left">
            <h2>Interior</h2>
            <span>Tailored Solutions</span>
          </div>

          <div className="middle">
            <p>
              Our interior design services are personalized to reflect your
              style and preferences. From concept development to the final
              touches, we ensure every detail is meticulously crafted to bring
              your vision to life.
            </p>
          </div>

          <div className="icon">
            <img src={F1} alt="Service Icon" />
          </div>
        </div>

        <div className="service-row">
          <div className="left">
            <h2>Consultation</h2>
            <span>Expert Advice</span>
          </div>

          <div className="middle">
            <p>
              Our consultation services provide expert guidance on design
              decisions, color schemes, and layout planning. We work closely
              with you to translate ideas into stunning results.
            </p>
          </div>

          <div className="icon">
            <img src={F2} alt="Service Icon" />
          </div>
        </div>

        <div className="service-row">
          <div className="left">
            <h2>Renovation</h2>
            <span>Transformative Changes</span>
          </div>

          <div className="middle">
            <p>
              Transform your space with renovation services that breathe new
              life into interiors — complete overhaul or subtle upgrade, we
              bring it alive!
            </p>
          </div>

          <div className="icon">
            <img src={F3} alt="Service Icon" />
          </div>
        </div>
      </section>

      <div className="concept">
        <div className="top-text">
          FROM CONCEPT <br /> TO COMPLETION
        </div>

        <div className="box-wrap">
          <div className="c1">
            <h1>01</h1>
            <p>Consultation & Vision</p>
          </div>

          <div className="c1">
            <h1>02</h1>
            <p>Design & Planning</p>
          </div>

          <div className="c1">
            <h1>03</h1>
            <p>Project Coordination & Execution</p>
          </div>

          <div className="c1">
            <h1>04</h1>
            <p>The Final Reveal & Beyond</p>
          </div>
        </div>
      </div>

      <div className="make">
        <div className="img-box">
          <img src={Make} alt="make" />
        </div>
      </div>

      <div className="why-choose">
        <h1>WHY CHOOSE US?</h1>

        <div className="choose-grid">
          <div className="choose-card text-card">
            <div className="content">
              <h3>Proven Expertise</h3>
              <p>Over 20 years of experience in the industry</p>
            </div>
          </div>

          <div className="choose-card img-card">
            <img src={K1} alt="choose-img" />
          </div>
        </div>

        <div className="choose-2">
          <div className="choose-card img-card">
            <img src={K2} alt="choose-img" />
          </div>
          <div className="choose-card text-card">
            <div className="content">
              <h3>Design Excellence</h3>
              <p>Recognized for innovative and dedicated service</p>
            </div>
          </div>
        </div>

        <div className="choose-3">
          <div className="choose-card text-card">
            <div className="content">
              <h3>Client Loyalty</h3>
              <p>95% client retention rate</p>
            </div>
          </div>

          <div className="choose-card img-card">
            <img src={K3} alt="choose-img" />
          </div>
        </div>
      </div>

      <footer class="footer">
        <div class="footer-container">
          <div class="footer-section">
            <h3>Contact</h3>
            <p>info@mysite.com</p>
            <p>123-456-7890</p>
            <p>500 Terry Francine St. San Francisco, CA 94158</p>
          </div>

          <div class="footer-section">
            <h3>Follow Us</h3>
            <ul class="social-links">
              <li>
                <a href="/">Instagram</a>
              </li>
              <li>
                <a href="/">Facebook</a>
              </li>
              <li>
                <a href="/">YouTube</a>
              </li>
            </ul>
          </div>

          <div class="footer-section">
            <h3>Legal</h3>
            <ul class="footer-links">
              <li>
                <a href="/">Privacy Policy</a>
              </li>
              <li>
                <a href="/">Accessibility Statement</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
