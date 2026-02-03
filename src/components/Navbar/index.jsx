import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import phoenixLogo from '../../assets/phoenixLogo.svg';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import phoenixLogoMob from '../../assets/phoenixLogoMob.svg';
import mobFootBg from '../../assets/mobFootBg.svg';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <div className='hidden md:flex flex-row justify-between px-6 lg:px-[100px] py-2.5 shadow-[0px_2px_30.7px_10px_rgba(0,0,0,0.06)] fixed w-full z-[11] bg-white'>
        <Link to="/">
          <div>
            <img src={phoenixLogo} alt="Logo" />
          </div>
        </Link>
        <div className='flex flex-row gap-10'>
          <Link 
            to="/about-us" 
            className='flex flex-col justify-center font-inter text-base font-normal leading-[19.36px] text-center text-[#100A5C]'
          >
            About Us
          </Link>
          <Link 
            to="/faq" 
            className='flex flex-col justify-center font-inter text-base font-normal leading-[19.36px] text-center text-[#100A5C]'
          >
            FAQs
          </Link>
          <Link 
            to="/contact-us" 
            className='flex flex-col justify-center font-inter text-base font-normal leading-[19.36px] text-center text-[#100A5C]'
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className='md:hidden'>
        {/* Mobile Header */}
        {!isOpen && (
          <div className="flex flex-row justify-between py-[18px] px-4 fixed w-full z-[11] bg-white shadow-[0px_2px_30.7px_10px_rgba(0,0,0,0.06)]">
            <div className="flex flex-col justify-between z-[11]">
              <Link to="/">
                <img src={phoenixLogoMob} alt="Logo" />
              </Link>
            </div>
            <div
              className="flex flex-col justify-center cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              <GiHamburgerMenu className="w-[30px] h-[23px] text-black" />
            </div>
          </div>
        )}

        {/* Full-Screen Overlay Menu */}
        {isOpen && (
          <div
            className="bg-white text-black fixed top-0 left-0 w-full h-full bg-cover bg-center flex flex-col z-[10]"
            style={{
              backgroundImage: `url(${mobFootBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Close Button Header */}
            <div
              className="pb-4 absolute flex flex-row justify-between pt-4 px-4 text-white text-3xl w-full shadow-[0px_2px_30.7px_10px_rgba(0,0,0,0.06)] bg-white"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex flex-col justify-between z-[11]">
                <Link to="/">
                  <img src={phoenixLogoMob} alt="Logo" />
                </Link>
              </div>
              <IoClose className="w-[30px] h-[30px] text-black cursor-pointer" />
            </div>

            {/* Menu Options */}
            <div className='mt-[80px] h-full'>
              <div className="text-white text-2xl space-y-6 text-center px-[25px] py-5">
                <div className="cursor-pointer text-black text-left border-b border-[#D9D9D9] pb-2.5 font-inter text-base font-normal leading-[19.36px] text-[#100A5C]">
                  <Link to="/about-us" onClick={() => setIsOpen(false)}>
                    About Us
                  </Link>
                </div>
                <div className="cursor-pointer text-black text-left border-b border-[#D9D9D9] pb-2.5 font-inter text-base font-normal leading-[19.36px] text-[#100A5C]">
                  <Link to="/faq" onClick={() => setIsOpen(false)}>
                    FAQs
                  </Link>
                </div>
                <div className="cursor-pointer text-black text-left border-b border-[#D9D9D9] pb-2.5 font-inter text-base font-normal leading-[19.36px] text-[#100A5C]">
                  <Link to="/contact-us" onClick={() => setIsOpen(false)}>
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;