import React from 'react';
import "./About.css";
import aboutImg from "../../images/about-img.jpg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src = {aboutImg} alt = "" />
          </div>
          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About BookHub</h2>
            <p className='fs-17'>The Book Hub is a place where readers can explore, discover, and enjoy books from different genres. It helps you search for books, view details, and find your next favorite read.</p>
            <p className='fs-17'>Whether you love fiction, non-fiction, or academic books, The Book Hub makes it simple and easy to connect with stories that inspire you.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
