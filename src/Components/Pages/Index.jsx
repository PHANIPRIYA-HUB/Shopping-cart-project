import React, { useState, useRef } from "react";

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
//Data
import Products from '../../Product.json';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function Index() {

    const [filterSortOption, setFilterSortOption] = useState('all');
    const navigate = useNavigate();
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
    }
    const productsRef = useRef(null);

    const scrollToProducts = () => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth' });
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

    }

    return (
        <>
            { /*Hero*/}
            <div className="hero">
                <Swiper
                    slidesPerView={1}
                    spaceBetween={0}
                    modules={[Autoplay, EffectFade]}
                    effect='fade'
                    loop={true}
                    autoplay={{ delay: 3000 }}>
                    <SwiperSlide>
                        <div className="hero-wrap hero-wrap-1">
                            <div className="hero-content">
                                <h5>NEW COLLECTION</h5>
                                <h1>Inspiring Your Fashion Journey</h1>
                                <p className="my-3">From global trends to everyday essentials, we're here to guide you through a world of style possibilities..</p>
                                 <button onClick={scrollToProducts} className='btn hero-btn mt-3'>Shop Now</button>

                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="hero-wrap hero-wrap-2">
                            <div className="hero-content">
                                <h5>ESSENTIAL ITEMS</h5>
                                <h1>Crafted for Confidence.</h1>
                                <p className="my-3">Discover timeless pieces where exceptional quality meets modern design, ensuring comfort and elegance in every stitch/</p>
                                <button onClick={scrollToProducts} className='btn hero-btn mt-3'>Shop Now</button>

                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="hero-wrap hero-wrap-3">
                            <div className="hero-content">
                                <h5>GLOW UP</h5>
                                <h1>Your Style, Uniquely You.</h1>
                                <p className="my-3">Empowering self-expression through thoughtfully curated fashion that speaks to your individuality.</p>
                                <button onClick={scrollToProducts} className='btn hero-btn mt-3'>Shop Now</button>

                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            {/* Products */}
            <div className="product-container py-5 ay-5" ref={productsRef}>
                <div className="container position-relative">
                    <div className="row">
                        <div className="section-title mb-5 product-title text-center">
                            <h2 className="fw-semibold fs-1">Our Featured Products</h2>
                            <p className="text-muted">Get the style you want</p>
                        </div>
                    </div>
                    <Swiper slidesPerView={4} spaceBetween={20} modules={[Navigation]}
                        navigation={{ nextEl: ".product-swiper-next", prevEl: ".product-swiper-next" }}
                        breakpoints={{
                            1399: { slidesPerView: 4 },
                            1199: { slidesPerView: 3 },
                            991: { slidesPerView: 2 },
                            767: { slidesPerView: 1.5 },
                            0: { slidesPerView: 1 },
                        }}
                        className='mt-4 swiper position-relative'  >
                        {Products.filter(product => product.id >= 5 && product.id <= 10).map(product => (
                            <SwiperSlide key={product.id}>
                                <div className=" product-item text-center position-relative">
                                    <div className="product-image w-100 position-relative overflow-hidden">
                                        <img src={product.image} className="img-fluid" alt="" />
                                        <img src={product.secondimage} className="img-fluid" alt="" />
                                        <div className="product-icons gap-3">
                                            <div className="product-icon" title='Add to wishlist' onClick={() => addToWishlist(product)}>
                                                <i className="bi bi-heart fs-5"></i>
                                            </div>
                                            <div className="product-icon" title='Add to cart' onClick={() => addToCart(product)}>
                                                <i className="bi bi-cart3 fs-5"></i>
                                            </div>
                                        </div>
                                        <span className={`tag badge text-white ${product.tag === 'New' ? 'bg-danger' : 'bg-success'}`}>
                                            {product.tag}
                                        </span>

                                    </div>
                                    <Link to={`/product/${product.id}`} className='text-decoration-none text-black'>
                                        <div className="product-content pt-3">
                                            <span className="price text-decoration-none fw-light">{product.price}</span>
                                            <h3 className="title pt-1 fs-6 ">{product.Productname}</h3>
                                        </div>
                                    </Link>

                                </div>
                            </SwiperSlide>

                        ))}
                    </Swiper>
                </div>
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
            />

        </>

    )
}
export default Index