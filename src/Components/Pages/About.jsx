import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <>
      {/* Section Banner for consistency */}
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative"><Link to='/'>Home</Link></li>
        <li className="position-relative active"><a href="#" className='ps-5'>About Us</a></li>
      </ol>

      <div className="container my-5 py-4">
        {/* Hero Section */}
        <div className="row justify-content-center align-items-center mb-5 pb-4">
          <div className="col-lg-8 text-center">
            <h1 className="display-4 fw-bold text-dark mb-3">About Trenzio</h1>
            <p className="lead text-muted mb-4">
              Trenzio is a modern fashion hub dedicated to bringing the latest styles and timeless elegance directly to your wardrobe. Our vision is to make high-quality, inspiring fashion accessible to everyone, everywhere.
            </p>
            <img
              src="https://placehold.co/800x450/B0E0E6/000000?text=Fashion+Showroom"
              alt="Trenzio Fashion Showroom"
              className="img-fluid rounded-4 shadow-sm"
              style={{ maxHeight: '450px', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Our Mission Section */}
        <div className="row justify-content-center align-items-center my-5 py-4">
          <div className="col-lg-6 order-lg-1 order-2">
            <h2 className="fw-bold text-dark mb-3">Our Mission</h2>
            <p className="text-secondary fs-5">
              We believe that fashion is more than just clothing; it's a form of self-expression and confidence. Our mission is to empower individuals to express their unique style by offering curated collections that blend global trends with exceptional comfort and quality.
            </p>
            <p className="text-secondary">
              Every piece in our collection is thoughtfully selected, ensuring it meets our high standards for design, material, and ethical production. We strive to create a seamless and inspiring shopping experience for our community.
            </p>
          </div>
          <div className="col-lg-5 text-center order-lg-2 order-1 mb-4 mb-lg-0">
            <img
              src="https://placehold.co/400x400/ADD8E6/000000?text=Our+Mission"
              alt="Our Mission"
              className="img-fluid rounded-circle shadow-sm"
              style={{ maxWidth: '350px', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Our Values Section */}
        <div className="row justify-content-center align-items-center my-5 py-4">
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src="https://placehold.co/400x400/C8F0FF/000000?text=Our+Values"
              alt="Our Values"
              className="img-fluid rounded-circle shadow-sm"
              style={{ maxWidth: '350px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-lg-6">
            <h2 className="fw-bold text-dark mb-3">Our Values</h2>
            <ul className="list-unstyled text-secondary fs-5">
              <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Quality:</strong> We commit to offering only the finest materials and craftsmanship.</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Innovation:</strong> We continuously seek out new trends and sustainable practices.</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Customer Focus:</strong> Your satisfaction and style journey are at the heart of everything we do.</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Integrity:</strong> We operate with transparency and honesty in all our dealings.</li>
            </ul>
          </div>
        </div>

        {/* Call to Action or Footer Message */}
        <div className="text-center mt-5 pt-4 border-top">
          <p className="lead text-dark">
            Join the Trenzio family and discover your next favorite outfit!
          </p>
          <Link to="/shop" className="btn btn-dark btn-lg rounded-pill px-4 py-2 mt-3">
            Shop Now <i className="bi bi-arrow-right-short ms-2"></i>
          </Link>
        </div>
      </div>
    </>
  );
};

export default About;
