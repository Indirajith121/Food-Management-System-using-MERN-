import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export const Cart = ({ cartItems, setCartItems }) => {
  const [complete, setComplete] = useState(false);

  // Remove single item from cart
  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.product._id !== id));
    toast.info("Item removed from cart");
  };

  // Place the order
  const placeOrder = () => {
    if (cartItems.length === 0) {
      toast.warning("Cart is empty!");
      return;
    }

    fetch(`${process.env.REACT_APP_API_URL}/order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cartItems)
    })
      .then(() => {
        setCartItems([]);
        setComplete(true);
        toast.success("Order placed successfully!");
      })
      .catch(err => {
        console.error(err);
        toast.error("Failed to place order.");
      });
  };

  return (
    <div className="container container-fluid">
      <h2 className="mt-5">Your Cart: <b>{cartItems.length} items</b></h2>

      <div className="row d-flex justify-content-between">
        <div className="col-12 col-lg-8">
          {cartItems.map((item, index) => (
            <Fragment key={index}>
              <hr />
              <div className="cart-item">
                <div className="row">
                  <div className="col-4 col-lg-3">
                    <img
                      src={item.product.images[0].image} 
                      alt={item.product.name} 
                      height="90" 
                      width="115"
                    />
                  </div>

                  <div className="col-5 col-lg-3">
                    <Link to={`/product/${item.product._id}`}>
                      <p>{item.product.name}</p>
                    </Link>
                  </div>

                  <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                    <p>${item.product.price}</p>
                  </div>

                  <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                    <p>Qty: {item.qty}</p>
                  </div>

                  <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                    <button 
                      onClick={() => removeItem(item.product._id)} 
                      className="btn btn-danger"
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>

        <div className="col-12 col-lg-3 my-4">
          <div id="order_summary">
            <h4>Order Summary</h4>
            <hr />
            <p>Subtotal: {cartItems.length} (Units)</p>
            <p>
              Est. total: $
              {cartItems.reduce((total, item) => total + item.product.price * item.qty, 0).toFixed(2)}
            </p>
            <hr />
            <button 
              id="checkout_btn" 
              className="btn btn-primary btn-block" 
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
