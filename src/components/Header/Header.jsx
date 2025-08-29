import React from 'react';
import Navbar from "../Navbar/Navbar";
import SearchForm from "../SearchForm/SearchForm";
import "./Header.css";

const Header = () => {
  return (
    <div className='holder'>
        <header className='header'>
            <Navbar />
            <div className='header-content flex flex-c text-center text-white'>
                <h2 className='header-title text-capitalize'>find your book of choice.</h2><br />
                <p className='header-text fs-18 fw-3'>Easily search for your favorite books by title, author, or subject.Discover new reads, explore book details, and find the perfect story for you.
Just type in what you’re looking for and let Book Finder do the rest!</p>
                <SearchForm />
            </div>
        </header>
    </div>
  )
}

export default Header