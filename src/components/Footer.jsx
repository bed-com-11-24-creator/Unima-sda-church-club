import { Link } from 'react-router-dom';
import { Church, MapPin, Phone, Mail, Globe, Share2, MessageCircle } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/logo.png" alt="UNIMA SDA Logo" className="brand-logo-img" />
            <span>UNIMA SDA</span>
          </Link>
          <p className="footer-desc">
            A community of believers dedicated to worship, fellowship, and service. Join us in our journey of faith.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Social 1"><Globe size={20} /></a>
            <a href="#" aria-label="Social 2"><Share2 size={20} /></a>
            <a href="#" aria-label="Social 3"><MessageCircle size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/sermons">Sermons</Link></li>
            <li><Link to="/groups">Singing Groups</Link></li>
            <li><Link to="/leadership">Leadership</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul className="contact-info">
            <li>
              <MapPin size={18} className="text-primary" />
              <span>UNIMA Campus, Zomba, Malawi</span>
            </li>
            <li>
              <Phone size={18} className="text-primary" />
              <span>+265 988 608 138</span>
            </li>
            <li>
              <Mail size={18} className="text-primary" />
              <span>info@unimasda.org</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} UNIMA SDA Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
