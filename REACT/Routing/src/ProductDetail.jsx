import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error(`Product not found`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <h1>Loading product...</h1>;
  if (error) return <h1>{error}</h1>;
  if (!product) return <h1>No product found</h1>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/user">← Back to Products</Link>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} width={200} />
      <h3>${product.price}</h3>
      <p>{product.description}</p>
      <p><strong>Category:</strong> {product.category}</p>
    </div>
  );
};

export default ProductDetail;
