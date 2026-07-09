import React from 'react';
import { Facebook, Instagram, Globe, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ onNavClick }) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    if (onNavClick) {
      onNavClick(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <footer id="contact" className="footer-wrapper">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-col-info">
            <h2 className="footer-logo">LITTLE <span>PENANG</span></h2>
            <p className="footer-desc">
              Bringing the authentic taste of Penang's hawker culture to Sheffield.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/penang_little/" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://google.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Google Reviews">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col-links">
            <h3>Quick Links</h3>
            <ul className="footer-links-list">
              <li><a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Home</a></li>
              <li><a href="#our-story" onClick={(e) => handleLinkClick(e, 'our-story')}>Our Story</a></li>
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Menu Highlights</a></li>
              <li><a href="#visit-us" onClick={(e) => handleLinkClick(e, 'visit-us')}>Visit Us</a></li>
              <li><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact & Info</a></li>
            </ul>
          </div>

          {/* Column 3: Menu Highlights */}
          <div className="footer-col-links">
            <h3>Menu Highlights</h3>
            <ul className="footer-links-list">
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Char Kway Teow</a></li>
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Hainanese Chicken Rice</a></li>
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Wonton Soup Noodles</a></li>
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Claypot Chicken Rice</a></li>
              <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>Penang Assam Laksa</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="footer-col-links">
            <h3>Contact Us</h3>
            <div>
              <div className="footer-contact-item">
                <Phone size={16} className="footer-contact-icon" />
                <span>0114 123 4557</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} className="footer-contact-icon" />
                <span>hello@littlepenang.co.uk</span>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} className="footer-contact-icon" />
                <span>Blend Family Food Hall,<br />Sheffield City Centre, S1 2AN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Little Penang Sheffield. All rights reserved.</p>
          <p>Designed with Passion &amp; Authentic Malaysian Heritage.</p>
        </div>
      </div>
    </footer>
  );
}
