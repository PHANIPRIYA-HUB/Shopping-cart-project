import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Trenzio</h5>
            <p className="text-muted small">
              Trendy collections, trusted quality. Explore the best styles for every occasion.
            </p>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link to="/shop" className="text-light text-decoration-none">Shop</Link></li>
              <li><Link to="/about" className="text-light text-decoration-none">About</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">Contact</Link></li>
              <li><Link to="/blog" className="text-light text-decoration-none">Blog</Link></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1"><i className="ri-map-pin-line me-2"></i> Hyderabad, India</p>
            <p className="small mb-1"><i className="ri-phone-line me-2"></i> +91 98765 43210</p>
            <p className="small"><i className="ri-mail-line me-2"></i> support@trenzio.com</p>
          </div>

          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3 fs-5">
              <a href="#" className="text-light"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-light"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-light"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-light"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>

        <div className="text-center pt-3 border-top border-secondary mt-4 small text-muted">
          {new Date().getFullYear()} Trenzio. All rights reserved.
        </div>
      </div>
    </footer>
    
  );
}

export default Footer;
