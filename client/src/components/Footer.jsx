import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            <img src="/logo.png" alt="Revolt Bikes" className="footer-logo-img" />
          </div>
          <p>Bangladesh's premier destination for premium bikes. We deliver quality, performance, and expert advice.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Shop Bikes</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Store Locator</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">Warranty Info</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li>📞 +880 1XXX-XXXXXX</li>
            <li>💬 WhatsApp: Click to chat</li>
            <li>✉️ support@revoltbikes.com</li>
            <li>📍 Dhaka, Bangladesh</li>
            <li>🕐 Mon-Sat: 9AM-7PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© 2025 Revolt Bikes. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Cookie Policy</a>
          </div>
          <div className="payment-methods">
            <span className="payment-badge">bKash</span>
            <span className="payment-badge">Nagad</span>
            <span className="payment-badge">SSL</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">Visa</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
