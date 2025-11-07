import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails({ cartItems, setCartItems }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/products/${id}`)
      .then(res => res.json())
      .then(res => setProduct(res.product))
      .catch(err => console.log(err));
  }, [id]);

  const addToCart = () => {
    const itemExist = cartItems.find(item => item.product._id === product._id);
    if (!itemExist) {
      setCartItems(prev => [...prev, { product, qty }]);
      alert("Added to cart successfully");
    } else {
      alert("Item already in cart");
    }
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="container container-fluid">
      <div className="row f-flex justify-content-around">
        <div className="col-12 col-lg-5">
          <img src={product.images[0].image} alt={product.name} height="500" width="500" />
        </div>

        <div className="col-12 col-lg-5 mt-5">
          <h3>{product.name}</h3>
          <p>Product # {product._id}</p>

          <hr />

          <p>Price: ${product.price}</p>

          <div className="stockCounter d-inline">
            <button className="btn btn-danger" onClick={() => setQty(q => Math.max(q - 1, 1))}>-</button>
            <input type="number" value={qty} readOnly className="form-control count d-inline" />
            <button className="btn btn-primary" onClick={() => setQty(q => q + 1)}>+</button>
          </div>

          <button onClick={addToCart} className="btn btn-primary ml-4">Add to Cart</button>

          <hr />

          <p>Status: {product.stock > 0 ? "In Stock" : "Out of Stock"}</p>
          <hr />
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
