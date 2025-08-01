import React from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'Top 10 Summer Trends 2025',
      date: 'July 10, 2025',
      author: 'Fashionista Editor',
      image: 'https://placehold.co/600x400/E0F2F7/000000?text=Summer+Trends', // Placeholder image
      description: 'Discover the hottest fashion trends that will dominate Summer 2025, from vibrant colors to sustainable fabrics.'
    },
    {
      id: 2,
      title: 'How to Style Oversized Shirts',
      date: 'June 28, 2025',
      author: 'Style Guru',
      image: 'https://placehold.co/600x400/F0F8FF/000000?text=Oversized+Shirts', // Placeholder image
      description: 'Master the art of wearing oversized shirts with these essential tips and tricks for a chic and comfortable look.'
    },
    {
      id: 3,
      title: 'The Rise of Eco-Friendly Materials in Fashion',
      date: 'June 15, 2025',
      author: 'Green Living',
      image: 'https://placehold.co/600x400/E6FFE6/000000?text=Eco+Fashion', // Placeholder image
      description: 'Explore how sustainable and eco-friendly materials are transforming the fashion industry and what it means for your wardrobe.'
    },
    {
      id: 4,
      title: 'Your Guide to Accessorizing Any Outfit',
      date: 'May 20, 2025',
      author: 'Accessory Expert',
      image: 'https://placehold.co/600x400/FFF8DC/000000?text=Accessories', // Placeholder image
      description: 'Learn how to elevate any outfit with the right accessories, from statement jewelry to versatile scarves.'
    },
  ];

  return (
    <>
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative"><Link to='/'>Home</Link></li>
        <li className="position-relative active"><a href="#" className='ps-5'>Blog</a></li>
      </ol>

      <div className="container my-5 py-4">
        <h1 className="text-center mb-4 fw-bold text-dark">Our Latest Insights</h1>
        <p className="text-center text-muted mb-5 lead">
          Stay updated with the newest trends, style guides, and industry news.
        </p>

        <div className="row g-4 justify-content-center">
          {posts.map(post => (
            <div className="col-lg-4 col-md-6 col-sm-10" key={post.id}>
              <div className="card shadow-sm border-0 rounded-4 h-100 overflow-hidden">
                <img src={post.image} className="card-img-top" alt={post.title} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body p-4 d-flex flex-column">
                  <h5 className="card-title fw-semibold text-dark mb-2">{post.title}</h5>
                  <p className="card-text text-muted small mb-3">
                    By {post.author} on {post.date}
                  </p>
                  <p className="card-text text-secondary flex-grow-1">{post.description}</p>
                  {/* Removed the "Read More" Link */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;
