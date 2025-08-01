import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Products from '../../Product.json'; // Assuming Product.json is in the same directory or adjust path
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function SearchPage() {
    const location = useLocation();
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    // Functions for cart and wishlist (copied from Index.jsx for consistency)
    const addToWishlist = (product) => {
        const existing = JSON.parse(localStorage.getItem('wishlist')) || [];
        if (!existing.some(p => p.id === product.id)) {
            const updated = [...existing, product];
            localStorage.setItem('wishlist', JSON.stringify(updated));
            window.dispatchEvent(new Event('wishlistUpdated'));
            toast.success(` ${product.Productname} Product added to Your Wishlist`);
        }
        else {
            toast.info(`${product.Productname} is already in your wishlist`);
        }
    };

    const addToCart = (product) => {
        const existing = JSON.parse(localStorage.getItem('cart')) || [];
        const alreadyInCart = existing.find(p => p.id === product.id);

        if (!alreadyInCart) {
            const updatedProduct = { ...product, quantity: 1 };
            const updatedCart = [...existing, updatedProduct];
            localStorage.setItem('cart', JSON.stringify(updatedCart));
            window.dispatchEvent(new Event('cartUpdated'));
            toast.success(` ${product.Productname} added to Your cart`);
        }
        else {
            toast.info(`${product.Productname} is already in your cart`);
        }
    };

    useEffect(() => {
        // Parse the query parameter from the URL
        const params = new URLSearchParams(location.search);
        const query = params.get('query') || '';
        setSearchQuery(query);

        if (query) {
            const lowerCaseQuery = query.toLowerCase();
            // Filter products based on the query
            const filtered = Products.filter(product => {
                // Safely check if properties exist before calling toLowerCase()
                const productNameMatches = product.Productname && product.Productname.toLowerCase().includes(lowerCaseQuery);
                const categoryMatches = product.category && product.category.toLowerCase().includes(lowerCaseQuery);
                const descriptionMatches = product.description && product.description.toLowerCase().includes(lowerCaseQuery); // Assuming description exists

                return productNameMatches || categoryMatches || descriptionMatches;
            });
            setSearchResults(filtered);
        } else {
            setSearchResults([]); // Clear results if query is empty
        }
    }, [location.search]); // Re-run effect when the URL search params change

    return (
        <>
            <ol className="section-banner py-3 position-relative">
                <li className="position-relative"><Link to='/'>Home</Link></li>
                <li className="position-relative active"><a href="#" className='ps-5'>Search Results</a></li>
            </ol>

            <div className="container my-5 py-4">
                <h1 className="text-center mb-4 fw-bold text-dark">
                    Search Results for: "{searchQuery}"
                </h1>
                {searchResults.length === 0 && searchQuery ? (
                    <p className="text-center lead text-muted">No products found matching your search.</p>
                ) : searchResults.length === 0 && !searchQuery ? (
                    <p className="text-center lead text-muted">Enter a search term to find products.</p>
                ) : (
                    <div className="row g-4 justify-content-center">
                        {searchResults.map(product => (
                            <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
                                <div className="product-item text-center position-relative card shadow-sm border-0 rounded-4 h-100">
                                    <div className="product-image w-100 position-relative overflow-hidden">
                                        <img src={product.image} className="img-fluid" alt={product.Productname} />
                                        {product.secondimage && (
                                            <img src={product.secondimage} className="img-fluid product-second-image" alt={product.Productname} />
                                        )}
                                        <div className="product-icons gap-3">
                                            <div className="product-icon" title='Add to wishlist' onClick={() => addToWishlist(product)}>
                                                <i className="bi bi-heart fs-5"></i>
                                            </div>
                                            <div className="product-icon" title='Add to cart' onClick={() => addToCart(product)}>
                                                <i className="bi bi-cart3 fs-5"></i>
                                            </div>
                                        </div>
                                        {product.tag && (
                                            <span className={`tag badge text-white ${product.tag === 'New' ? 'bg-danger' : 'bg-success'}`}>
                                                {product.tag}
                                            </span>
                                        )}
                                    </div>
                                    <Link to={`/product/${product.id}`} className='text-decoration-none text-black'>
                                        <div className="product-content pt-3">
                                            <span className="price text-decoration-none fw-light">{product.price}</span>
                                            <h3 className="title pt-1 fs-6 ">{product.Productname}</h3>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
        </>
    );
}

export default SearchPage;
