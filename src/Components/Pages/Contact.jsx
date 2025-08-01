import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <>
      {/* Section Banner for consistency */}
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative"><Link to='/'>Home</Link></li>
        <li className="position-relative active"><a href="#" className='ps-5'>Contact Us</a></li>
      </ol>

      <div className="container my-5 py-4">
        {/* Hero Section for Contact */}
        <div className="text-center mb-5 pb-3">
          <h1 className="display-4 fw-bold text-dark mb-3">Get in Touch</h1>
          <p className="lead text-muted">
            We'd love to hear from you! Whether you have a question about our products, need assistance, or just want to say hello, our team is ready to help.
          </p>
        </div>

        <div className="row g-5 justify-content-center">
          {/* Left Column: Contact Form */}
          <div className="col-lg-7">
            <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5">
              <h3 className="fw-bold text-dark mb-4">Send Us a Message</h3>
              <form className="row g-4">
                <div className="col-md-6">
                  <label htmlFor="nameInput" className="form-label visually-hidden">Your Name</label>
                  <input type="text" className="form-control form-control-lg rounded-pill" id="nameInput" placeholder="Your Name" required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="emailInput" className="form-label visually-hidden">Your Email</label>
                  <input type="email" className="form-control form-control-lg rounded-pill" id="emailInput" placeholder="Your Email" required />
                </div>
                <div className="col-12">
                  <label htmlFor="subjectInput" className="form-label visually-hidden">Subject</label>
                  <input type="text" className="form-control form-control-lg rounded-pill" id="subjectInput" placeholder="Subject (Optional)" />
                </div>
                <div className="col-12">
                  <label htmlFor="messageTextarea" className="form-label visually-hidden">Your Message</label>
                  <textarea className="form-control rounded-4" id="messageTextarea" rows="6" placeholder="Your Message" required></textarea>
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-dark btn-lg rounded-pill px-5 py-3 mt-3">
                    Send Message <i className="bi bi-send-fill ms-2"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Contact Information */}
          <div className="col-lg-5">
            <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 bg-light">
              <h3 className="fw-bold text-dark mb-4">Contact Information</h3>
              <ul className="list-unstyled">
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-envelope-fill fs-4 text-info me-3"></i>
                  <div>
                    <h6 className="fw-semibold mb-1">Email Us</h6>
                    <p className="text-muted mb-0">support@trenzio.com</p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-telephone-fill fs-4 text-info me-3"></i>
                  <div>
                    <h6 className="fw-semibold mb-1">Call Us</h6>
                    <p className="text-muted mb-0">+91 98765 43210</p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-geo-alt-fill fs-4 text-info me-3"></i>
                  <div>
                    <h6 className="fw-semibold mb-1">Our Main Office</h6>
                    <p className="text-muted mb-0">123 Fashion Lane, Hyderabad, India</p>
                  </div>
                </li>
              </ul>
              <hr className="my-4" />
              <h5 className="fw-bold text-dark mb-3">Follow Us</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-dark fs-4"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-twitter"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>

        {/* Optional: Map Section */}
        <div className="row justify-content-center mt-5 pt-4">
          <div className="col-12">
            <h2 className="text-center fw-bold text-dark mb-4">Find Us on the Map</h2>
            <div className="map-container rounded-4 overflow-hidden shadow-sm" style={{ height: '400px', width: '100%' }}>
              {/* Replace this iframe with your actual Google Maps embed code */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.757022989182!2d78.3941575148773!3d17.4223402880571!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93a8c1f0b0c1%3A0x8f7f7f7f7f7f7f7f!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1678901234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location on Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
