import React from 'react';
import "../navcss/Review.css";
import Footer from './../Footer';

const Review = () => {
  return (
    <>
      <section className="review-section">
        <h2 className="title">What Our Customers Say</h2>

        <div className="review-container">

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              The design project is visually stunning and highly effective in conveying the intended message.
            </p>
            <div className="profile">
              <img src="https://i.pravatar.cc/60?img=12" alt="User" />
              <div>
                <h4>Kristin Watson</h4>
                <span>Jun 27, 2020</span>
              </div>
            </div>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              The unconventional solutions and bold colors give the project a unique character.
            </p>
            <div className="profile">
              <img src="https://i.pravatar.cc/60?img=5" alt="User" />
              <div>
                <h4>Ellyse Perry</h4>
                <span>Jun 27, 2020</span>
              </div>
            </div>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              This is not only beautiful but also highly functional. Aesthetically pleasing and user-friendly.
            </p>
            <div className="profile">
              <img src="https://i.pravatar.cc/60?img=33" alt="User" />
              <div>
                <h4>Guy Hawkins</h4>
                <span>Jun 27, 2020</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Review;
