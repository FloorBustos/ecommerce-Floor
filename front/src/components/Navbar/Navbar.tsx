'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Swal from 'sweetalert2';
import Cookies from 'js-cookie';

const Navbar = () => {
  const { userData, setUserData } = useAuth();
  const router = useRouter();

  const handleLogin = () => router.push('/login');
  const handleRegister = () => router.push('/register');
  const handleDashboard = () => router.push('/dashboard');
  const handleCart = () => router.push('/cart');

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to log out?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ec4899',
      cancelButtonColor: '#9d174d',
      confirmButtonText: 'Yes, log out',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      Cookies.remove("userSession", { path: "/" });
      localStorage.removeItem("userSession");
      setUserData(null);
      router.push('/login');

      Swal.fire({
        title: 'Logged out!',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div>
      {/* Navbar superior */}
      <nav className="bg-transparent border-b border-pink-300 backdrop-blur-md">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img
              src="/pagina%20web,m4.png"
              className="h-15 rounded-full shadow-md"
              alt="Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap text-pink-600">
              FlorTech
            </span>
          </Link>

          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            {!userData ? (
              <>
                <button
                  onClick={handleRegister}
                  className="text-sm text-pink-500 hover:underline"
                >
                  Sign Up
                </button>
                <button
                  onClick={handleLogin}
                  className="text-sm border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleDashboard}
                  className="text-sm border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleCart}
                  className="text-sm border border-pink-400 text-pink-600 px-4 py-1 rounded-full hover:bg-pink-100 transition"
                >
                  Cart
                </button>
                <button
                  onClick={handleLogout}
                  className="text-sm border border-red-400 text-red-600 px-4 py-1 rounded-full hover:bg-red-100 transition"
                >
                  Logout
                </button>
              </>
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
                <Link href="/" className="text-pink-600 hover:underline hover:text-pink-400">
                  Home
                </Link>
              </li>
              {userData && (
                <>
                  {/* Links para usuarios logueados si querés */}
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
