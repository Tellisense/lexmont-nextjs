'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      style={{ backgroundColor: isScrolled ? '#FFFFFF' : 'transparent' }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Pixel Goat"
              width={160}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </div>

          {/* CTA Button */}
          <button
            className="px-6 py-3 font-semibold rounded-full transition-all duration-300 shadow-button hover:shadow-button-hover"
            style={{
              backgroundColor: '#FF6311',
              color: '#FFFFFF',
            }}
            onClick={() => window.location.href = '#contact'}
          >
            Book a Call
          </button>
        </div>
      </div>
    </header>
  );
}
