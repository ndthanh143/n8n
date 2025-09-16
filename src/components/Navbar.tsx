'use client';

import { useState } from 'react';

import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className='bg-white shadow-sm border-b border-gray-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <div className='flex items-center'>
            <Link href='/' className='flex items-center space-x-2'>
              <div className='w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center'>
                <span className='text-white font-bold text-sm'>n8n</span>
              </div>
              <span className='text-xl font-bold text-gray-900'>n8n</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-4'>
              <Link
                href='/'
                className='text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors'
              >
                Home
              </Link>
              <Link
                href='/workflows'
                className='text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors'
              >
                Workflows
              </Link>
              <Link
                href='/integrations'
                className='text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors'
              >
                Integrations
              </Link>
              <Link
                href='/docs'
                className='text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors'
              >
                Documentation
              </Link>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className='hidden md:flex items-center space-x-4'>
            <Link
              href='/login'
              className='text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium'
            >
              Sign In
            </Link>
            <Link
              href='/signup'
              className='bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors'
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900'
            >
              <svg
                className='h-6 w-6'
                fill='none'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                {isMenuOpen ? (
                  <path d='M6 18L18 6M6 6l12 12' />
                ) : (
                  <path d='M4 6h16M4 12h16M4 18h16' />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className='md:hidden'>
            <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200'>
              <Link
                href='/'
                className='text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
              >
                Home
              </Link>
              <Link
                href='/workflows'
                className='text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
              >
                Workflows
              </Link>
              <Link
                href='/integrations'
                className='text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
              >
                Integrations
              </Link>
              <Link
                href='/docs'
                className='text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
              >
                Documentation
              </Link>
              <div className='pt-4 pb-3 border-t border-gray-200'>
                <Link
                  href='/login'
                  className='text-gray-600 block px-3 py-2 rounded-md text-base font-medium'
                >
                  Sign In
                </Link>
                <Link
                  href='/signup'
                  className='bg-blue-600 text-white block px-3 py-2 rounded-md text-base font-medium mt-2'
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
