import React from "react"
import {Link} from 'react-router-dom'
import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation

function Nav() {
    const [cartCount , setCartCount] =useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [showSearchBar, setShowSearchBar] = useState(false); // State to control search bar visibility
    const [searchQuery, setSearchQuery] = useState(''); // State to store search input
    const navigate = useNavigate(); // Initialize useNavigate hook

    const updateCounts=()=>{
        const cart= JSON.parse(localStorage.getItem('cart'))|| [];
        const wishlist= JSON.parse(localStorage.getItem('wishlist'))|| [];
        const totalCartItems = Array.isArray(cart)
            ? cart.reduce((acc, item) => acc + (item?.quantity || 1), 0)
            : 0;
        setCartCount(totalCartItems);
        setWishlistCount(wishlist.length);
    };

    useEffect(()=>{
        updateCounts();
        const handleCartUpdate=()=> updateCounts();
        const handleWishlistUpdate=()=> updateCounts();

        window.addEventListener('cartUpdated', handleCartUpdate);
        window.addEventListener('wishlistUpdated', handleWishlistUpdate);

        const onStorageChange=(e)=>{
            if(e.key==='cart'||e.key==='wishlist'){
                updateCounts();
            }
        };
        window.addEventListener('storage',onStorageChange);
        return()=>{
            window.removeEventListener('cartUpdated',handleCartUpdate);
            window.removeEventListener('wishlistUpdated',handleWishlistUpdate);
            window.removeEventListener('storage',onStorageChange);
        };

    },[]);

    // Function to toggle search bar visibility
    const toggleSearchBar = () => {
        setShowSearchBar(!showSearchBar);
        if (showSearchBar) { // If closing, clear search query
            setSearchQuery('');
        }
    };

    // Function to handle search submission
    const handleSearch = (e) => {
        e.preventDefault(); // Prevent default form submission
        if (searchQuery.trim()) {
            // Navigate to a search results page, passing the query as a URL parameter
            navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
            setShowSearchBar(false); // Hide search bar after search
            setSearchQuery(''); // Clear search query
        }
    };

    return (
        <>
            {/*Navbar*/}
            <div className="nav w-100 fixed-top bg-white shadow-sm">
                <nav className="navbar navbar-expand-lg py-3 justify-content-between align-items-center w-100 nav-wrapper">
                    {/* Toggle Button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    {/* Mobile logo */}
                    <Link to='/' className="navbar-brand mx-auto d-lg-none d-flex">
                        <h2 className='m-0 fw-bold' style={{ letterSpacing: "2px" }}>TRENZIO</h2>
                    </Link>
                    {/* Mobile icons */}
                    <ul className="d-lg-none d-flex align-items-center gap-3">
                        <li className="nav-item">
                            {/* Search icon for mobile, toggles search bar */}
                            <a href="#" onClick={toggleSearchBar}>
                                <i className="bi bi-search fs-5 text-dark"></i>
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="#" data-bs-toggle="modal" data-bs-target="#signupModal" >
                                <i className="bi bi-person fs-5 text-dark"></i>
                            </a>
                        </li>
                        <li className="nav-item position-relative d-lg-none">
                            <Link to="/wishlist">
                                <i className="bi bi-heart fs-5 text-dark"></i>
                                <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill">{wishlistCount}</span>
                            </Link>
                        </li>
                        <li className="nav-item position-relative">
                            <Link to="/cart">
                                <i className="bi bi-bag fs-5 text-dark"></i>
                                <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill">{cartCount}</span>
                            </Link>
                        </li>
                    </ul>

                    {/* Main Nav */}
                    <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
                        {/* Left nav link */}
                        <ul className="navbar-nav nav-menu align-items-center gap-4">
                            <li className="nav-item">
                                <Link to='/' className="nav-link"> Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to='/about' className="nav-link"> About</Link>
                            </li>
                            <li className="nav-item">
                                <Link to='/shop' className="nav-link"> Shop</Link>
                            </li>
                            <li className="nav-item">
                                <Link to='/stores' className="nav-link"> Stores</Link>
                            </li>
                            <li className="nav-item">
                                <Link to='/blog' className="nav-link"> Blog</Link>
                            </li>
                            <li className="nav-item">
                                <Link to='/contact' className="nav-link"> Contact Us</Link>
                            </li>
                        </ul>
                        {/* cENTER LOGO */}
                        <Link to='/' className="navbar-brand order-0 d-none d-lg-flex mx-auto">
                            <h2 className="m-0 fw-bold" style={{ letterSpacing: '2px' }}>TRENZIO</h2>
                        </Link>
                        {/* Right icons */}
                        <ul className="navbar-nav d-none d-lg-flex align-items-center gap-4">
                            <li className="nav-item">
                                {/* Search icon for desktop, toggles search bar */}
                                <a href="#" onClick={toggleSearchBar}>
                                    <i className="bi bi-search fs-5 text-dark"></i>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#" data-bs-toggle="modal" data-bs-target="#signupModal">
                                    <i className="bi bi-person fs-5 text-dark"></i>
                                </a>
                            </li>
                            <li className="nav-item position-relative d-none d-lg-flex">
                                <Link to="/wishlist">
                                    <i className="bi bi-heart fs-5 text-dark"></i>
                                    <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill">{wishlistCount}</span>
                                </Link>
                            </li>
                            <li className="nav-item position-relative d-none d-lg-flex">
                                <Link to="/cart">
                                    <i className="bi bi-bag fs-5 text-dark"></i>
                                    <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill">{cartCount}</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>

            {/* Search Bar Overlay/Modal */}
            {showSearchBar && (
                <div className="search-overlay d-flex align-items-center justify-content-center" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    zIndex: 1050,
                    padding: '20px',
                    backdropFilter: 'blur(5px)'
                }}>
                    <div className="container">
                        <div className="d-flex justify-content-end mb-3">
                            <button className="btn btn-lg btn-close" onClick={toggleSearchBar} aria-label="Close search"></button>
                        </div>
                        <form onSubmit={handleSearch} className="d-flex flex-column flex-md-row gap-2">
                            <input
                                type="text"
                                className="form-control form-control-lg rounded-pill shadow-sm flex-grow-1"
                                placeholder="Search for products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                            />
                            <button type="submit" className="btn btn-dark btn-lg rounded-pill px-4">
                                <i className="bi bi-search me-2"></i> Search
                            </button>
                            <button type="button" className="btn btn-outline-secondary btn-lg rounded-pill px-4" onClick={() => setSearchQuery('')}>
                                Clear
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Sign-up Modal (kept as is) */}
            <div className="modal fade" id='signupModal' tabIndex='-1' aria-labelledby='signupModalLabel' aria-hidden='true'>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content p-4">
                        <div className="modal-header border-0">
                            <h5 className="modal-title fw-bold" id='signupModalLabel'> Sign Up</h5>
                            <button type='button' className='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="mb-3">
                                    <label className='form-label'>Name</label>
                                    <input type="text" className="form-control" placeholder="Enter your Name" required />
                                </div>
                                <div className="mb-3">
                                    <label className='form-label'>Email Address</label>
                                    <input type="email" className="form-control" placeholder="Enter Email Address" required />
                                </div>
                                <div className="mb-3">
                                    <label className='form-label'>Password </label>
                                    <input type="password" className="form-control" placeholder="Enter Password" required />
                                </div>
                                <p className="text-muted">
                                    By Signing Up, you agree to our <a href="#" className='text-success text-decoration-none'>Terms</a>& <a href="#" className="text-success text-decoration-none">Privacy Policy</a>
                                </p>
                                <button type='button' className='btn btn-dark w-100'>Sign Up</button>

                            </form>
                            <div className=" text-center mt-3">
                                <p> Already have an account ?<a href="#" className="text-success fw-bold">Sign in</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Nav
