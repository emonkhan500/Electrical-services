'use client';

import { Down, Inbox, Phone } from '@/icon';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const Header = () => {
  const [showPageDropdown, setShowPageDropdown] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  return (
    <header className="w-full h-[130px]">
      {/* Top Bar */}
      <div className="bg-bg-top-header ">
        <div className="wraper px-14 md:px-[115px] py-[13px] flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 text-white text-sm font-medium">
              <Inbox />
              <a
                href="mailto:infoapixs@gmail.com"
                className="text-[12px] md:text-[14px] font-medium leading-[122%]"
              >
                infoapixs@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-white text-sm font-medium">
              <Phone />
              <a
                href="tel:+95555222222"
                className="text-[12px] md:text-[14px] font-medium leading-[122%]"
              >
                +95555222222
              </a>
            </div>
          </div>

          {/* Right Section - Social Icons */}
          <div className="hidden md:flex items-center gap-[14px]">
            <Image
              src="/insta.png"
              alt="Logo"
              width={24}
              height={24}
              className="rounded-full cursor-pointer"
            />
            <Image
              src="/x.png"
              alt="Logo"
              width={24}
              height={24}
              className="rounded-full cursor-pointer"
            />
            <Image
              src="/utube.png"
              alt="Logo"
              width={24}
              height={24}
              className="rounded-full cursor-pointer"
            />
            <Image
              src="/fb.png"
              alt="Logo"
              width={24}
              height={24}
              className="rounded-full cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-header h-20 relative">
        <div className="wraper px-5 xl:px-[115px] py-[13px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo.png" width={49} height={54} alt="Logo" />
            <span className="font-bold text-2xl text-primary-text hover:text-secondary-text">
              APIXS
            </span>
          </Link>

          {/* Navigation Menu (Large Screen Only) */}
          <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <a
              href="/"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              HOME
            </a>

            {/* PAGE Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setShowPageDropdown(!showPageDropdown)}
                className="text-primary-text font-medium leading-[122%] text-sm flex items-center gap-2.5 hover:text-secondary-text transition duration-300 hover:underline"
              >
                PAGE
                <Down />
              </button>
              {showPageDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <a
                    href="/gallery"
                    className="block px-4 py-2 text-primary-text  text-sm hover:text-secondary-text transition duration-300 hover:underline"
                  >
                    Gallery
                  </a>
                  <a
                    href="faq"
                    className="block px-4 py-2 text-primary-text  text-sm hover:text-secondary-text transition duration-300 hover:underline"
                  >
                    FAQ
                  </a>
                </div>
              )}
            </div>

            <a
              href="/service"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              SERVICE
            </a>
            <a
              href="/portfolio"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              PRFFOLIO
            </a>
            <a
              href="/testimonial"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              TESTIMONIAL
            </a>
            <a
              href="/news"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              NEWS
            </a>
            <a
              href="/contact"
              className="text-primary-text font-medium leading-[122%] text-sm hover:text-secondary-text transition duration-300 hover:underline"
            >
              CONTACT
            </a>
          </nav>

          {/* CTA Button (Large Screen Only) */}
          <button className="hidden lg:flex w-[150px] xl:w-[165px] h-[49px] justify-center items-center bg-secondary-text text-primary-text hover:text-white hover:scale-95 transition duration-200 font-bold rounded-sm text-[16px]  shadow-md">
            CALL NOW
          </button>

          {/* Mobile Hamburger Button */}
          <button
            className="lg:hidden text-primary-text text-3xl"
            onClick={() => setShowMobileNav(!showMobileNav)}
          >
            {showMobileNav ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileNav && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-md z-10">
            <nav className="flex flex-col items-start px-6 py-4 gap-4">
              <a
                href="/"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                HOME
              </a>

              {/* PAGE Dropdown */}
              <div className="relative group">
                <button
                  onClick={() => setShowPageDropdown(!showPageDropdown)}
                  className="text-primary-text font-medium leading-[122%] text-sm flex items-center gap-2.5 hover:text-secondary-text "
                >
                  PAGE
                  <Down />
                </button>
                {showPageDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                    <a
                      href="/gallery"
                      className="block px-4 py-2 text-primary-text hover:text-secondary-text text-sm "
                    >
                      Gallery
                    </a>
                    <a
                      href="faq"
                      className="block px-4 py-2 text-primary-text hover:text-secondary-text text-sm"
                    >
                      FAQ
                    </a>
                  </div>
                )}
              </div>

              <a
                href="/service"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                SERVICE
              </a>
              <a
                href="/portfolio"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                PORTFOLIO
              </a>
              <a
                href="/testimonial"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                TESTIMONIAL
              </a>
              <a
                href="/news"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                NEWS
              </a>
              <a
                href="/contact"
                className="text-primary-text text-sm hover:text-secondary-text "
              >
                CONTACT
              </a>

              <button className="w-full h-[49px] bg-secondary-text text-primary-text hover:text-white hover:scale-95 transition duration-200 font-bold rounded-sm text-[16px]  shadow-md">
                CALL NOW
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
