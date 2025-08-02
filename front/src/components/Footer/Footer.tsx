import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white/5 backdrop-blur-md border-t border-pink-300 dark:border-pink-400 rounded-lg shadow-md m-4 text-white">
      <div className="w-full max-w-screen-xl mx-auto p-6 md:py-10">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a href="#" className="flex items-center mb-4 sm:mb-0 space-x-3">
            <img
              src="/pagina%20web,m4.png"
              className="h-10"
              alt="Logo"
            />
            <span className="text-2xl font-semibold tracking-wide text-pink-400">
              FlorTech
            </span>
          </a>
          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-pink-500 sm:mb-0">
            <li><a href="#" className="hover:underline me-4 md:me-6">About</a></li>
            <li><a href="#" className="hover:underline me-4 md:me-6">Privacy</a></li>
            <li><a href="#" className="hover:underline me-4 md:me-6">Terms</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <hr className="my-6 border-pink-600 sm:mx-auto" />
        <span className="block text-sm text-pink-500 sm:text-center">
          © 2025 <a href="#" className="hover:underline">FlorTech</a>. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
