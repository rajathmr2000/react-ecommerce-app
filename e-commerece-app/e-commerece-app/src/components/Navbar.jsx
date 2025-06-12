import React, { useEffect } from 'react'
import { useState } from 'react';
import SearchBar from './searchBar';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/authContect';
import axiosInstance from '../api/axiosInstance';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../redux/slices/cartSlice';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { navBar } = useContent();
  const { userId, userName } = useAuth();
  const dispatch = useDispatch();
  const { items , status } = useSelector((state) => state.cart);

  useEffect(()=>{
   dispatch(fetchCart(userId))
  },[])
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-16">
        <div className="flex items-center justify-between h-16">
          {/* Left Section: Logo, Nav Links, and Search */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <Link to="/" className="text-xl font-bold text-gray-800">{navBar.websiteButton}</Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/orders" className="text-gray-600 hover:text-gray-900 font-medium">{navBar.myOrdersButton}</Link>
              <SearchBar />
            </div>
          </div>

          {/* Right Section: Cart and Login */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="flex items-center text-gray-600 hover:text-gray-900 font-medium">
              {/* Cart Icon SVG */}
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className="ml-2 text-sm">{items?.length}</span>
            </Link>
            <a href={ userName ? "/account" : "/login"} className="hidden sm:block text-gray-600 hover:text-gray-900 font-medium">{userName ? userName : navBar.LoginButton}</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMobileMenu} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
              <span className="sr-only">Open main menu</span>
              {/* Render hamburger or close icon based on state */}
              {isMobileMenuOpen ? (
                // Close Icon
                <svg className="h-6 w-6 block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Icon
                <svg className="h-6 w-6 block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu, show/hide based on menu state. */}
      {/* Conditionally render the mobile menu using a ternary operator */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">My Orders</a>
            <a href="#" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium sm:hidden">Login</a>
          </div>
          {/* Mobile Search Bar */}
          <div className="px-5 pb-4">
            <SearchBar />
          </div>
        </div>
      )}
    </nav>
  );
}
