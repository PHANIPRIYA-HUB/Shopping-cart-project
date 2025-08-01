import React from 'react'
import Products from '../../Product.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/effect-fade';
import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'; // This import is correct for v6

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



function Productdetails() {

    const { id } = useParams();
    const product = Products.find((p) => p.id.toString() === id);
    const [mainImage, setMainImage] = useState('');
    const [images, setImages] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const storedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        setWishlist(storedWishlist);
    }, []);

    const navigate = useNavigate(); // Correctly initialized for v6, replaces useHistory

    const handleBuyNow = () => {
        // Create an item object for the product, ensuring quantity is 1 for "Buy It Now"
        const itemToBuy = {
            ...product, // Spread all properties of the current product
            quantity: quantity || 1 // Use the selected quantity or default to 1
        };
        // Use navigate to go to /checkout and pass the item as state
        // Wrap the single item in an array to be consistent with cart structure
        navigate('/checkout', { state: { items: [itemToBuy] } });

        // The localStorage lines were already commented out/removed, which is good.
    };


    useEffect(() => {
        if (product) {
            setMainImage(product.image);
            setImages([product.image, product.secondimage].filter(Boolean));
            setQuantity(1)
        }
    }, [product]);



    const colors = ['#000000', '#7B3F00', '#9BBEC8'];
    const handleAddToCart = () => {

        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingItemIndex = cart.findIndex((item) => item.id === product.id);

        if (existingItemIndex >= 0) {
            // If product already in cart, increase quantity
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Else add new item
            cart.push({ ...product, quantity });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        toast.success("Added to cart!", {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
        });

    };
    const toggleWishlist = () => {
        const storedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        const isInWishlist = storedWishlist.some(item => item.id === product.id);

        let updatedWishlist;

        if (isInWishlist) {
            updatedWishlist = storedWishlist.filter(item => item.id !== product.id);
            toast.info(`${product.Productname} removed from your wishlist`);
        } else {
            updatedWishlist = [...storedWishlist, product];
            toast.success(`${product.Productname} added to your wishlist`);
        }

        setWishlist(updatedWishlist);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        window.dispatchEvent(new Event('wishlistUpdated'));
    };



    return (
        <>
            <ol className="section-banner py-3 position-relative">
                <li className="position-relative"><Link to='/'>Home</Link></li>
                <li className="position-relative active"><a href="#" className='ps-5'>Beauty & Cosmetics</a></li>
                <li className="position-relative active"><a href="#" className='ps-5'>{product.Productname}</a></li>
            </ol>

            <div className="container py-5">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="d-flex flex-column-reverse flex-md-row mb-4">
                            <div className="d-flex flex-column me-3 thumbnail-images" >
                                {images.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Thumb ${idx}`}
                                        onClick={() => setMainImage(img)}
                                        className={`img-thumbnail ${mainImage === img ? 'border-dark' : ''}`}
                                        style={{ width: 60, height: 80, objectFit: 'cover', cursor: 'pointer' }}
                                    />
                                ))}
                            </div>
                            <img src={mainImage} alt="Main" className='img-fluid' />

                        </div>
                    </div>
                    <div className="col-xl-6">
                        <h5 className="fw-bold">{product.price}</h5>
                        <h2 className='mb-4 fw-semibold'>{product.Productname}</h2>
                        <div className="mb-3">
                            <i
                                className={`ri-heart${wishlist.some(item => item.id === product.id) ? '-fill' : '-line'} fs-4`}
                                style={{ color: 'crimson', cursor: 'pointer' }}
                                title="Add to Wishlist"
                                onClick={toggleWishlist}
                            ></i>
                        </div>


                        <p className="mb-1 fw-semibold">Color: Black</p>
                        <div className="d-flex gap-2 mb-4">
                            {colors.map((color, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        backgroundColor: color,
                                        width: 25,
                                        height: 25,
                                        borderRadius: '50%',
                                        border: '1px solid #ccc',
                                        cursor: 'pointer',

                                    }}
                                >
                                </div>
                            ))}
                        </div>
                        <p className="fw-semibold mb-1">Quantity</p>
                        <div className="d-flex align-items-center gap-3 mb-4 quantity">
                            <div className="d-flex align-items-center Quantity-box" style={{ maxwidth: '200px' }}>
                                <button className="btn-count border-0"
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
                                <input type="text" className='form-control text-center mx-2'
                                    value={quantity}
                                    readOnly />
                                <button className="btn-count border-0"
                                    onClick={() => setQuantity((q) => Math.max(1, q + 1))}>+</button>

                            </div>
                            <button className="btn-custome w-100 " onClick={handleAddToCart}>Add to cart</button>

                        </div>
                        {/* Modified the onClick handler for BUY IT NOW button */}
                        <button className="btn-custome2 w-100 border-0" onClick={handleBuyNow}>Buy it now</button>
                        <hr />
                        <p><strong>Vendor:</strong> Vendor 4</p>
                        <p><strong>Collections: </strong> Bestseller, Featured, New Arrival, Products under $40</p>
                        <p><strong>SKU:</strong> 501</p>
                    </div>
                </div>
            </div >
            <div className="container my-5">
                <ul className="nav nav-tabs border-0 justify-content-center mb-4" id='productTab' role='tablist'>
                    <li className="nav-item" role='presentation'>
                        <button className="nav-link tab active border-0 fw-bold fs-4 text-capitalize"

                            id='description-tab'
                            data-bs-toggle="tab"
                            data-bs-target="#description"
                            type="button"
                        >
                            Description
                        </button>
                    </li>
                    <li className="nav-item" role='presentation'>
                        <button className="nav-link tab  border-0 fw-bold fs-4 text-capitalize"
                            id="shipping-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#shipping"
                            type="button"
                        >
                            Shipping and Return
                        </button>
                    </li>
                </ul>
                <div className="tab-content" id="productTabContent">
                    <div className="tab-pane fade show active" id="description" role="tabpanel">
                        <p><strong>For office, party, daily purpose</strong></p>
                        <p>Imported necklace with emerald stones</p>
                        <h5 className="mt-4">Benefits</h5>
                        <ul className="Benefits-list p-0">
                            <li className="position-relative">24 carats</li>
                            <li className="position-relative"> Emerald stones</li>
                            <li className="position-relative">Imported from paris</li>
                            <li className="position-relative">party wear</li>
                            <li className="position-relative">Flexible size</li>
                        </ul>
                    </div>
                    <div className="tab-pane fade" id="shipping" role="tabpanel">
                        <p>We typically process and ship orders within 1 week, with shipping costs calculated.</p>
                    </div>


                </div>
            </div>
            <ToastContainer />
        </>
    )


}
export default Productdetails
