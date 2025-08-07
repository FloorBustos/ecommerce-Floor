'use client';

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const DashboardViews = () => {
  const { userData, setUserData } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    setUserData(null); // limpia sesión y localStorage
    router.push('/');  // redirige a home
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-white flex items-start justify-center px-6 pt-20">
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl max-w-xl w-full p-8 border-2 border-pink-400 flex items-center space-x-8 animate-fadeIn">
        {/* Avatar */}
        <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-pink-500 via-pink-400 to-pink-600 shadow-lg flex items-center justify-center text-white text-6xl font-extrabold ring-4 ring-pink-300">
          {typeof userData?.user?.name === 'string' && userData.user.name.length > 0
            ? userData.user.name.charAt(0).toUpperCase()
            : 'U'}
          <div className="absolute top-0 left-0 w-full h-full rounded-full bg-white opacity-10 animate-pulse"></div>
        </div>

        {/* Info */}
        <div className="flex flex-col text-pink-700 flex-grow">
          <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-pink-600 via-pink-400 to-pink-600 bg-clip-text text-transparent drop-shadow-md">
            Welcome, <span className="capitalize">{userData?.user.name || 'Guest'}</span>
          </h1>
          <p className="text-lg md:text-xl mb-2">
            <span className="font-semibold">Email:</span> {userData?.user.email || 'No email provided'}
          </p>
          <p className="text-lg md:text-xl mb-6">
            <span className="font-semibold">Address:</span> {userData?.user.address || 'No address provided'}
          </p>

          {/* Botón cerrar sesión */}
          <button
            onClick={handleLogout}
            className="self-start px-6 py-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-semibold shadow-lg transition"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardViews;
