import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useLocation } from 'react-router-dom'; // Keep this import

function Checkout() {
    const [deliveryOption, setDeliveryOption] = useState('ship');
    // Initialize cartItems directly from location.state
    // If location.state is null or items is undefined, default to an empty array
    const location = useLocation();
    const [cartItems, setCartItems] = useState([]);

    // This useEffect will now get the items from the navigation state
    useEffect(() => {
        // location.state will contain the 'items' array passed from ProductDetails or Cart
        const itemsFromNavigation = location.state?.items || [];
        setCartItems(itemsFromNavigation);
    }, [location.state]); // Re-run this effect if the location state changes

    // The `isBuyNow` state is no longer needed as the `items` array will implicitly tell us
    // if it's a single item (from Buy Now) or multiple (from cart).
    // The previous localStorage logic for `buyNowItem` and `checkoutSource` is removed.

    const handlePlaceOrder = () => {
        toast.success('Order placed successfully!');
        // No need to clear 'buyNowItem' from localStorage here,
        // as we are no longer relying on it for buy now functionality.
        // If you have other localStorage items to clear after an order, keep them here.
    };

    const totalPrice = cartItems.reduce((acc, item) => {
        // Ensure item.price is treated as a number. Assuming it's a string like "$123.45"
        const price = parseFloat(item.price.replace('$', ''));
        // Ensure item.quantity exists, default to 1 for single "Buy Now" items
        const quantity = item.quantity || 1;
        return acc + price * quantity;
    }, 0);

    const estimatedTax = (totalPrice * 0.1).toFixed(2);

    return (
        <>
            <div className="container my-5 pt-1">
                <div className="row g-4 mt-5">
                    {/* LEFT: Form Section */}
                    <div className="col-lg-7">
                        <h5>Contact</h5>
                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Email or Mobile phone number" />
                        </div>
                        <div className="form-check mb-4">
                            <input className="form-check-input" type="checkbox" id="newsCheck" />
                            <label className="form-check-label" htmlFor="newsCheck">
                                Email me with news and offers
                            </label>
                        </div>

                        <h5>Delivery</h5>
                        <div className="mb-3">
                            <div className="btn-group w-100" role="group">
                                <input
                                    type="radio"
                                    className="btn-check"
                                    name="deliveryOption"
                                    id="ship"
                                    checked={deliveryOption === 'ship'}
                                    onChange={() => setDeliveryOption('ship')}
                                />
                                <label className="btn btn-outline-dark" htmlFor="ship">Ship</label>

                                <input
                                    type="radio"
                                    className="btn-check"
                                    name="deliveryOption"
                                    id="pickup"
                                    checked={deliveryOption === 'pickup'}
                                    onChange={() => setDeliveryOption('pickup')}
                                />
                                <label className="btn btn-outline-dark" htmlFor="pickup">Pickup in store</label>
                            </div>
                        </div>

                        {deliveryOption === 'ship' && (
                            <>
                                <div className="mb-3">
                                    <select className="form-select">
                                        <option>Vietnam</option>
                                        <option>United States</option>
                                        <option>France</option>
                                    </select>
                                </div>
                                <div className="row mb-3">
                                    <div className="col">
                                        <input type="text" className="form-control" placeholder="First Name (optional)" />
                                    </div>
                                    <div className="col">
                                        <input type="text" className="form-control" placeholder="Last Name (optional)" />
                                    </div>
                                </div>
                            </>
                        )}

                        {deliveryOption === 'pickup' && (
                            <div className="container my-4">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h6 className="fw-semibold mb-0">Store Location</h6>
                                    <a href="#" className="text-decoration-none small">Change location</a>
                                </div>
                                <div className="alert alert-danger d-flex flex-column rounded-3">
                                    <div className="d-flex align-items-center mb-1">
                                        <i className="bi bi-exclamation-circle-fill me-2"></i>
                                        <strong>No Stores Available with your items</strong>
                                    </div>
                                    <div>
                                        <a href="#" className="text-decoration-underline" style={{ color: '#7b1c1c' }}>
                                            Ship to address
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Common Shipping Address Fields */}
                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Address" />
                        </div>
                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Apartment, suite, etc. (optional)" />
                        </div>
                        <div className="row mb-3">
                            <div className="col">
                                <input type="text" className="form-control" placeholder="City" />
                            </div>
                            <div className="col">
                                <input type="text" className="form-control" placeholder="Postal Code (optional)" />
                            </div>
                        </div>
                        <div className="form-check mb-4">
                            <input type="checkbox" className="form-check-input" id="saveInfo" />
                            <label htmlFor="saveInfo" className="form-check-label">Save this information for next time</label>
                        </div>

                        <h6>Shipping method</h6>
                        <div className="rounded p-3 d-flex justify-content-between align-items-center border" style={{ backgroundColor: "#f0f5ff" }}>
                            <span>Standard</span>
                            <span className="text-success">FREE</span>
                        </div>

                        {/* Payment Section */}
                        <div className="mt-5">
                            <h4 className="fw-semibold">Payment</h4>
                            <p className="text-muted mb-3">All transactions are secure and encrypted.</p>

                            <div className="border rounded">
                                <div className="bg-light border-bottom d-flex justify-content-between align-items-center p-3">
                                    <span className="fw-semibold">Credit card</span>
                                    <div className="bg-warning text-white rounded px-2 py-1 fw-bold">B</div>
                                </div>
                                <div className="p-3 bg-light">
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="Card number" />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <input type="text" className="form-control" placeholder="Expiration date (MM / YY)" />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <input type="text" className="form-control" placeholder="Security code" />
                                        </div>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="checkbox" id="billingCheck" defaultChecked />
                                        <label className="form-check-label" htmlFor="billingCheck">Use shipping address as billing address</label>
                                    </div>
                                </div>
                            </div>

                            <button className="btn w-100 mt-4 py-2 fw-semibold btn-dark">Pay now</button>
                            <div className="mt-5 border-top pt-3">
                                <a href="#" className="text-decoration-none small text-decoration-underline">Privacy policy</a>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Order Summary */}
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 p-4">
                            <h5 className="fw-bold mb-3"><i className="ri-shopping-cart-w-line me-2 text-info"></i>Order Summary</h5>
                            {cartItems.length === 0 ? (
                                <p className="text-muted">Your cart is Empty!</p>
                            ) : (
                                cartItems.map(item => (
                                    <div key={item.id} className="d-flex align-items-center mb-3 border-bottom pb-2">
                                        <img src={item.image} width="60" height="60" className="rounded me-3" style={{ objectFit: 'cover' }} alt="" />
                                        <div className="flex-grow-1">
                                            {/* Assuming item.Productname is the correct property for the name */}
                                            <h6 className="mb-1">{item.Productname}</h6>
                                            {/* Use item.quantity or default to 1 for "Buy Now" items */}
                                            <small className="text-muted">Qty: {item.quantity || 1}</small>
                                        </div>
                                        <div className="fw-semibold">
                                            {/* Calculate price per item, defaulting quantity to 1 if not present */}
                                            ${(parseFloat(item.price.replace('$', '')) * (item.quantity || 1)).toFixed(2)}
                                        </div>
                                    </div>
                                ))
                            )}
                            <hr />
                            <div className="d-flex justify-content-between small mb-1">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between small mb-1">
                                <span>Shipping</span>
                                <span>Enter Address</span>
                            </div>
                            <div className="d-flex justify-content-between small mb-1">
                                <span>Estimated Tax</span>
                                <span>${estimatedTax}</span>
                            </div>
                            <div className="d-flex justify-content-between fw-semibold mt-2">
                                <span>Total</span>
                                <span>${(totalPrice + parseFloat(estimatedTax)).toFixed(2)}</span>
                            </div>
                            <button className="btn w-100 mt-3 text-white fw-semibold" style={{ backgroundColor: "#3b5d50" }} onClick={handlePlaceOrder}>
                                <i className="ri-secure-payment-line me-2"></i>Place Order
                            </button>
                            <Link to="/cart" className="btn mt-2 text-decoration-none fw-semibold">
                                <i className="ri-arrow-left-line me-1"></i>Back To Cart!
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
}

export default Checkout;

