// Product.jsx
import { addToCart } from '@/Redux/slices/productSlice';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const Product = () => {
  const [products, setProducts] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0); // Assuming the API returns total count
  const itemsPerPage = 12; // Display 12 products per page

  const getAllProducts = async () => {
    try {
      const offset = (currentPage - 1) * itemsPerPage;
      const { data } = await axios.get(
        `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${itemsPerPage}`
      );
      if (data) {
        setProducts(data);
        // The API returns an array, so we'll have to manually set the total count for demonstration
        // A real API would return this in the response headers or a metadata field.
        setTotalProducts(200); // Set a large number for demonstration
      }
    } catch (error) {
      console.log('error while getting products', error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, [currentPage]); // Re-fetch products whenever the page changes

  const dispatch = useDispatch();

  const addCart = (product) => {
    dispatch(addToCart(product));
    console.log('Product added to cart:', product.title);
    alert(`Added ${product.title} to your cart!`);
  };

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Products</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {products && products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <img
                src={product.images[0]}
                alt={product.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <h2 style={{ fontSize: '1.2em', margin: '10px 0' }}>{product.title}</h2>
              <p style={{ fontWeight: 'bold', color: '#007BFF' }}>${product.price}</p>
              <p style={{ fontSize: '0.9em', color: '#555' }}>{product.description}</p>
            </div>
            <button
              onClick={() => addCart(product)}
              style={{
                marginTop: '10px',
                padding: '10px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1em'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      
      {/* Pagination UI */}
      {totalPages > 1 && (
        <Pagination className="mt-8">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious onClick={() => handlePageChange(currentPage - 1)} />
            </PaginationItem>
            {[...Array(totalPages)].map((_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  onClick={() => handlePageChange(index + 1)}
                  isActive={currentPage === index + 1}
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext onClick={() => handlePageChange(currentPage + 1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
};

export default Product;