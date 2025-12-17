import React from 'react'

const Footer = () => {
  return (
    <div>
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
  )
}

export default Footer