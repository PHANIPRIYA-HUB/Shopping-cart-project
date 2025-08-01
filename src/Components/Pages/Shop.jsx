import React from 'react';
import Products from '../../Product.json';
import { Link } from 'react-router-dom';

function Shop() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">All Products</h2>
      <div className="row g-4">
        {Products.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <div className="card h-100 border-0 shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="card-img-top p-3"
                style={{ height: '250px', objectFit: 'contain' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">{product.name}</h5>
                <p className="card-text text-muted small">
                  {product.description?.slice(0, 60)}...
                </p>
                <div className="mt-auto">
                  <p className="fw-bold text-primary mb-2">₹{product.price}</p>
                  <Link to={`/product/${product.id}`} className="btn btn-dark w-100">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
