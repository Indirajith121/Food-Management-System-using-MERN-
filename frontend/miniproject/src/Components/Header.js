import React from 'react'
import Search from './Search'
import { Link } from 'react-router-dom'

export const Header = ({cartItems}) => {
  return (
    <>
     {/* Navbar */}
      <nav className="navbar row">
        <div className="col-12 col-md-3">
          <div className="navbar-brand">
            <Link to="/"> <img width="150px" src="/images/logo.png" alt="Logo" /></Link>
          </div>
        </div>

        <div className="col-12 col-md-6 mt-2 mt-md-0">
          <Search/>
            </div>

        <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
          <Link to={'/cart'}>
          <span id="cart" className="ml-3">cart</span>
          <span className="ml-1" id="cart_count">{cartItems.length}</span><Link/>
          </Link>
        </div>
      </nav>
    </>
  )
}
