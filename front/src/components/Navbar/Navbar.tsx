import React from 'react';

const Navbar = () => {
  return (
    <div>
      {/* Navbar superior */}
      <nav className="bg-transparent border-b border-pink-300 backdrop-blur-md">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
          <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img
              src="/pagina%20web,m4.png"
              className="h-15 rounded-full shadow-md"
              alt="Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap text-pink-600">
              FlorTech
            </span>
          </a>
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <a
              href="tel:5541251234"
              className="text-sm text-pink-500 hover:underline"
            >
              (555) 412-1234
            </a>
            <a
              href="#"
              className="text-sm border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
            >
              Login
            </a>
          </div>
        </div>
      </nav>

      {/* Navbar inferior */}
      <nav className="bg-transparent border-t border-pink-300 backdrop-blur-md">
        <div className="max-w-screen-xl px-4 py-3 mx-auto">
          <div className="flex items-center">
            <ul className="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
              <li>
                <a
                  href="#"
                  className="text-pink-600 hover:underline hover:text-pink-400"
                  aria-current="page"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-pink-600 hover:underline hover:text-pink-400"
                >
                  Company
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-pink-600 hover:underline hover:text-pink-400"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-pink-600 hover:underline hover:text-pink-400"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
