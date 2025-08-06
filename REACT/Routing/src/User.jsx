import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

const User = () => {
  const { userName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://fakestoreapi.com/products`);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <h1 style={{ color: "red", marginTop: "200px", marginLeft: "60px" }}>Loading...</h1>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Welcome, {userName || 'Guest'}</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {products.map((item) => (
          <li key={item.id} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
            <img src={item.image} alt={item.title} width={100} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <Link to={`/product/${item.id}`}>
              <button>Details</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default User;
