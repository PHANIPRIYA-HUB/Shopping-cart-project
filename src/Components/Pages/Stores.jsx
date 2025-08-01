import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you might want to link back to home or other pages

const Stores = () => {
  // Define your store data in an array for easy mapping
  const storeLocations = [
    {
      id: 1,
      name: 'Hyderabad - Gachibowli',
      address: '123 Main Road, Gachibowli, Hyderabad, Telangana',
      phone: '+91 98765 43210',
      hours: 'Mon-Sat: 10:00 AM - 9:00 PM, Sun: 11:00 AM - 7:00 PM',
      mapLink: 'https://maps.google.com/?q=Gachibowli,Hyderabad' // Placeholder map link
    },
    {
      id: 2,
      name: 'Bangalore - Indiranagar',
      address: '456 Cross Street, Indiranagar, Bangalore, Karnataka',
      phone: '+91 99887 76655',
      hours: 'Mon-Sat: 10:30 AM - 9:30 PM, Sun: 11:00 AM - 7:00 PM',
      mapLink: 'https://maps.google.com/?q=Indiranagar,Bangalore' // Placeholder map link
    },
    {
      id: 3,
      name: 'Mumbai - Bandra',
      address: '789 Ocean View, Bandra West, Mumbai, Maharashtra',
      phone: '+91 91234 56789',
      hours: 'Mon-Sat: 10:00 AM - 10:00 PM, Sun: 12:00 PM - 8:00 PM',
      mapLink: 'https://maps.google.com/?q=Bandra,Mumbai' // Placeholder map link
    },
    {
      id: 4,
      name: 'Delhi - Connaught Place',
      address: '101 Central Park, Connaught Place, New Delhi, Delhi',
      phone: '+91 90123 45678',
      hours: 'Mon-Sun: 10:00 AM - 9:00 PM',
      mapLink: 'https://maps.google.com/?q=Connaught+Place,Delhi' // Placeholder map link
    },
  ];

  return (
    <>
      {/* Optional: Add a section banner similar to other pages for consistency */}
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative"><Link to='/'>Home</Link></li>
        <li className="position-relative active"><a href="#" className='ps-5'>Stores</a></li>
      </ol>

      <div className="container my-5 py-4">
        <h1 className="text-center mb-5 fw-bold text-dark">Find Our Stores</h1>
        <p className="text-center text-muted mb-5 lead">
          Visit us at one of our convenient locations. We look forward to seeing you!
        </p>

        <div className="row g-4 justify-content-center">
          {storeLocations.map(store => (
            <div className="col-lg-6 col-md-8 col-sm-10" key={store.id}>
              <div className="card shadow-sm border-0 rounded-4 h-100">
                <div className="card-body p-4">
                  <h4 className="card-title fw-semibold text-primary mb-3">{store.name}</h4>
                  <p className="card-text text-muted mb-2">
                    <i className="bi bi-geo-alt-fill me-2 text-info"></i>
                    {store.address}
                  </p>
                  <p className="card-text text-muted mb-2">
                    <i className="bi bi-telephone-fill me-2 text-info"></i>
                    {store.phone}
                  </p>
                  <p className="card-text text-muted mb-3">
                    <i className="bi bi-clock-fill me-2 text-info"></i>
                    {store.hours}
                  </p>
                  <a
                    href={store.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-sm rounded-pill mt-2"
                  >
                    <i className="bi bi-map-fill me-2"></i>
                    View on Map
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Stores;
