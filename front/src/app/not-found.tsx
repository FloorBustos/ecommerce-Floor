'use client';

import { MoveLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-white to-white text-white flex items-center justify-center px-4">
      <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl shadow-2xl max-w-md w-full text-center animate-fade-in-up border border-violet-500/30">
        <h1 className="text-[95px] font-extrabold text-pink-400 drop-shadow-sm mb-1 leading-none">
          404
        </h1>
        <p className="text-xl font-bold text-pink-500 mb-1">Oppss...</p>
        <p className="text-md text-pink-500 mb-6">
          Page not found.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-violet-200 to-pink-300 hover:from-pink-200 hover:to-pink-400 text-white rounded-full font-semibold shadow-md transition duration-300 hover:shadow-violet-400/50"
          >
            <MoveLeft size={20} />
            Return to the beginning.
          </a>

          <img
            src="https://ik.imagekit.io/yjl2aokgb/0be5e8a17df3091b4c7e70ebf8ad4108.jpg?updatedAt=1754086235157"
            alt="Robot triste"
            className="w-40 rounded-xl shadow-lg animate-bounce-slow"
          />
        </div>
      </div>
    </div>
  );
}


