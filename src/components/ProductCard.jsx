import React from 'react';

// ProductCard functional component
const ProductCard = ({ name, price, inStock, image, rating }) => {
  // Conditional rendering for stock status
  const stockStatus = inStock ? 'In Stock' : 'Out of Stock';
  const stockClass = inStock ? 'in-stock' : 'out-of-stock';

  // Function to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'star filled' : 'star'}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      {/* Product Image (bonus feature) */}
      {image && (
        <div className="product-image">
          <img src={image} alt={name} />
        </div>
      )}

      {/* Product Details */}
      <div className="product-details">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">₹{price.toLocaleString()}</p>

        {/* Rating Stars (bonus feature) */}
        {rating && (
          <div className="product-rating">
            {renderStars(rating)}
          </div>
        )}

        {/* Stock Status with conditional styling */}
        <p className={`stock-status ${stockClass}`}>
          {stockStatus}
        </p>

        {/* Add to Cart Button (bonus feature) */}
        <button
          className="add-to-cart-btn"
          disabled={!inStock}
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;