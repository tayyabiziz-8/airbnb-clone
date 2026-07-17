import "../styles/Footer.css";
import {
  FaGlobe,
  FaFacebook,
  FaInstagram
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div className="footer-column">
          <h4>Support</h4>

          <a href="/">Help Center</a>
          <a href="/">Get help with a safety issue</a>
          <a href="/">AirCover</a>
          <a href="/">Travel insurance</a>
          <a href="/">Anti-discrimination</a>
          <a href="/">Disability support</a>
          <a href="/">Cancellation options</a>
          <a href="/">Report neighborhood concern</a>
        </div>

        <div className="footer-column">
          <h4>Hosting</h4>

          <a href="/">Airbnb your home</a>
          <a href="/">Airbnb your experience</a>
          <a href="/">Airbnb your service</a>
          <a href="/">AirCover for Hosts</a>
          <a href="/">Hosting resources</a>
          <a href="/">Community forum</a>
          <a href="/">Hosting responsibly</a>
          <a href="/">Airbnb-friendly apartments</a>
          <a href="/">Join a free hosting class</a>
          <a href="/">Find a co-host</a>
          <a href="/">Refer a host</a>
        </div>

        <div className="footer-column">
          <h4>Airbnb</h4>

          <a href="/">2026 Summer Release</a>
          <a href="/">Newsroom</a>
          <a href="/">Careers</a>
          <a href="/">Investors</a>
          <a href="/">Gift cards</a>
          <a href="/">Airbnb.org emergency stays</a>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="footer-left">
          <span>© 2026 Airbnb, Inc.</span>
          <span>·</span>
          <a href="/">Privacy</a>
          <span>·</span>
          <a href="/">Terms</a>
          <span>·</span>
          <a href="/">Your Privacy Choices</a>
        </div>

        <div className="footer-right">
          <div className="language">
            <FaGlobe />
            <span>English (US)</span>
          </div>

          <div className="currency">
            <span>$</span>
            <span>USD</span>
          </div>

          <FaFacebook className="social-icon" />
          <FaXTwitter className="social-icon" />
          <FaInstagram className="social-icon" />
        </div>

      </div>

    </footer>
  );
}