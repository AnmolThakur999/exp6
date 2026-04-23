import React from 'react';
import ProductCard from './components/ProductCard';
import './styles.css';

function App() {
  // Sample product data
  const products = [
    {
      name: 'Laptop',
      price: 55000,
      inStock: true,
      image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Laptop',
      rating: 4
    },
    {
      name: 'Headphones',
      price: 2000,
      inStock: false,
      image: 'https://via.placeholder.com/300x200/F44336/FFFFFF?text=Headphones',
      rating: 3
    },
    {
      name: 'Mobile',
      price: 15000,
      inStock: true,
      image: 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=Mobile',
      rating: 5
    }
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Catalog</h1>
        <p>Discover our amazing products</p>
      </header>

      <main className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            image={product.image}
            rating={product.rating}
          />
        ))}
      </main>
    </div>
  );
}

export default App;

export default App
