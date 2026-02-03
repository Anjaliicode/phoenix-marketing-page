import React from 'react';
import { Link } from 'react-router-dom';
import logoFooter from '../../assets/logoFooter.svg';
import callFooter from '../../assets/callFooter.svg';
import mailFooter from '../../assets/mailFooter.svg';
import linkedIn from '../../assets/linkedIn.svg';
import facebook from '../../assets/faceBook.svg';
import twitter from '../../assets/twitter.svg';
import instagram from '../../assets/instagram.svg';
import linkedInMob from '../../assets/linkedInMob.png';
import facebookMob from '../../assets/facebookMob.png';
import instagramMob from '../../assets/instagramMob.png';
import footerBg from '../../assets/footerBg.svg';

function Footer() {
  return (
    <>
      {/* Desktop Footer */}
      <div 
        className='hidden lg:flex flex-col px-6 xl:px-[100px] py-10 text-white mt-[60px] bg-cover bg-no-repeat'
        style={{ backgroundImage: `url(${footerBg})` }}
      >
        {/* Top Layer with Logo and Links */}
        <div className='flex flex-row gap-[41px] py-5 border-b-[3px] border-[#009945]'>
          <Link to="/">
            <div>
              <img src={logoFooter} alt="Footer Logo" />
            </div>
          </Link>
          <div className='flex flex-row gap-[35px]'>
            <Link 
              to="/about-us" 
              className='flex flex-col justify-center font-inter text-base font-normal leading-[27px] text-left'
            >
              About Us
            </Link>
            <Link 
              to="/faq" 
              className='flex flex-col justify-center font-inter text-base font-normal leading-[27px] text-left'
            >
              FAQs
            </Link>
            <Link 
              to="/contact-us" 
              className='flex flex-col justify-center font-inter text-base font-normal leading-[27px] text-left'
            >
              Contact Us
            </Link>
            
          </div>
        </div>

        {/* Second Layer - Description */}
        <div className='mt-[30px] font-inter text-xs font-normal leading-4 text-left'>
          Phoenix Escrow is dedicated to optimizing your payment workflows with robust, scalable, and fully automated escrow management solutions. Our advanced platform integrates seamlessly via developer-centric RESTful APIs, enabling effortless scalability while maintaining enterprise-grade security and compliance. Whether you're a high-growth startup or an established enterprise, our cutting-edge infrastructure supports millions of secure, real-time transactions at unmatched efficiency and cost-effectiveness. Rely on Phoenix Escrow for precision-engineered solutions that streamline your operations, mitigate risk, and deliver the highest standards of transparency and transactional integrity.
        </div>

        {/* Third Layer - Contact and Social */}
        <div className='mt-[24.5px] flex flex-row justify-between'>
          <div className='flex flex-col gap-2'>
            <div className='font-inter text-base font-bold leading-8 text-left'>
              Get in Touch
            </div>
            <div className='flex flex-row gap-4'>
              <div className='flex flex-row gap-2'>
                <div>
                  <img src={callFooter} alt="Call" />
                </div>
                <div className='font-inter text-base font-normal leading-[27px] text-left'>
                  +91 8884263854
                </div>
              </div>
              <div className='flex flex-row gap-2'>
                <div>
                  <img src={mailFooter} alt="Mail" />
                </div>
                <div className='font-inter text-base font-normal leading-[27px] text-left'>
                  <a href="mailto:getstarted@letsphoenix.com">
                    getstarted@letsphoenix.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className='flex flex-col justify-between'>
            <div className='font-inter text-base font-bold leading-6 text-start'>
              Follow Us
            </div>
            <div className='flex flex-row justify-end gap-4'>
              <Link to="https://www.linkedin.com/company/lets-phoenix/about/">
                <div>
                  <img src={linkedIn} alt="LinkedIn" />
                </div>
              </Link>
              <Link to="https://www.facebook.com/profile.php?id=61573656725177/">
                <div>
                  <img src={facebook} alt="Facebook" />
                </div>
              </Link>
              <Link to="https://www.instagram.com/phoenixescrow/">
                <div>
                  <img src={instagram} alt="Instagram" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Fourth Layer - Copyright */}
        <div className='mt-[41px] font-inter text-base font-normal leading-[27px] text-left'>
          © 2025 Phoenix | All rights reserved | Made with 🧡
        </div>
      </div>

      {/* Mobile Footer */}
      <div className='flex flex-col lg:hidden bg-[#020064] py-6 px-4 mt-[44px]'>
        {/* Top Layer - Logo and Social Icons */}
        <div className='py-6 flex flex-row justify-between'>
          <Link to="/">
            <div>
              <img src={logoFooter} alt="Footer Logo" />
            </div>
          </Link>
          <div className='flex flex-row gap-2'>
            <Link to="https://www.linkedin.com/company/lets-phoenix/about/">
              <div className='w-7 h-7'>
                <img src={linkedInMob} alt="LinkedIn" />
              </div>
            </Link>
            <Link to="https://www.facebook.com/profile.php?id=61573656725177/">
              <div className='w-7 h-7'>
                <img src={facebookMob} alt="Facebook" />
              </div>
            </Link>
            <Link to="https://www.instagram.com/phoenixescrow/">
              <div className='w-7 h-7'>
                <img src={instagramMob} alt="Instagram" />
              </div>
            </Link>
          </div>
        </div>

        {/* Second Layer - Links */}
        <div className='mt-4 flex flex-row gap-[35%] border-b border-[#009945] pb-4'>
          <div className='flex flex-col gap-6'>
            <Link 
              to="/about-us" 
              className='font-inter text-xs font-normal leading-4 text-left text-white no-underline'
            >
              About Us
            </Link>
            <Link 
              to="/contact-us" 
              className='font-inter text-xs font-normal leading-4 text-left text-white no-underline'
            >
              Contact Us
            </Link>
            <Link 
              to="/faq" 
              className='font-inter text-xs font-normal leading-4 text-left text-white no-underline'
            >
              FAQs
            </Link>
          </div>
       
        </div>

        {/* Phoenix Description */}
        <div className='mt-5 font-inter text-xs font-normal leading-4 text-left text-white'>
          Phoenix Escrow is dedicated to optimizing your payment workflows with robust, scalable, and fully automated escrow management solutions. Our advanced platform integrates seamlessly via developer-centric RESTful APIs, enabling effortless scalability while maintaining enterprise-grade security and compliance. Whether you're a high-growth startup or an established enterprise, our cutting-edge infrastructure supports millions of secure, real-time transactions at unmatched efficiency and cost-effectiveness. Rely on Phoenix Escrow for precision-engineered solutions that streamline your operations, mitigate risk, and deliver the highest standards of transparency and transactional integrity.
        </div>

        {/* Get in Touch */}
        <div className='flex flex-col mt-4'>
          <div className='font-inter text-sm font-semibold leading-6 text-left text-white'>
            Get in Touch
          </div>
          <div className='flex flex-row gap-4 mt-4'>
            <div>
              <img src={callFooter} alt="Call" />
            </div>
            <div className='font-inter text-xs font-normal leading-[18px] text-left text-white flex flex-col justify-center'>
              +91 8884263854
            </div>
          </div>
          <div className='flex flex-row gap-4 mt-2.5'>
            <div>
              <img src={mailFooter} alt="Mail" />
            </div>
            <div className="font-inter text-xs font-normal leading-[18px] text-left text-white flex flex-col justify-center">
              <a href="mailto:getstarted@letsphoenix.com">
                getstarted@letsphoenix.com
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className='mt-4 font-inter text-base font-normal leading-[27px] text-left text-white'>
          © 2025 Phoenix | All rights reserved | Made with 🧡
        </div>
      </div>
    </>
  );
}

export default Footer;