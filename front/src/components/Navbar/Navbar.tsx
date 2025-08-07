'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const { userData } = useAuth();
  const router = useRouter();

  const handleLogin = () => router.push('/login');
  const handleAccount = () => router.push('/dashboard');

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
            <a href="/register" className="text-sm text-pink-500 hover:underline">
              Sign Up
            </a>

            {userData ? (
              <button
                onClick={handleAccount}
                className="flex items-center space-x-2 border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
              >
                <span className="font-medium">Mi cuenta</span>
                <div className="w-8 h-8 rounded-full bg-pink-300 text-white flex items-center justify-center shadow">
                  {typeof userData.user?.name === 'string' && userData.user.name.length > 0
                    ? userData.user.name.charAt(0).toUpperCase()
                    : 'U'}
                </div>
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="text-sm border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Navbar inferior */}
      <nav className="bg-transparent border-t border-pink-300 backdrop-blur-md">
        <div className="max-w-screen-xl px-4 py-3 mx-auto">
          <div className="flex items-center">
            <ul className="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
              <li>
                <a href="/" className="text-pink-600 hover:underline hover:text-pink-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-pink-600 hover:underline hover:text-pink-400">
                  Company
                </a>
              </li>
              <li>
                <a href="#" className="text-pink-600 hover:underline hover:text-pink-400">
                  Team
                </a>
              </li>
              <li>
                <a href="#" className="text-pink-600 hover:underline hover:text-pink-400">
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
