'use client';

import { Field, Formik, ErrorMessage } from "formik";
import { validateFormLogin } from "@/lib/validate";
import { login } from "@/services/authService";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useEffect } from "react";

const LoginViews = () => {
  const { userData, setUserData } = useAuth();
  const router = useRouter();

  // Si ya está logueado, redirigir al home automáticamente
  useEffect(() => {
    if (userData) {
      router.push("/");
    }
  }, [userData, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-white px-4 pt-[80px]">
      <div
        className="w-full max-w-md mx-auto p-8 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_20px_50px_rgba(255,105,180,0.3)] border border-pink-300 ring-2 ring-pink-200 animate-fadeIn transform transition duration-500 hover:scale-[1.01] hover:shadow-[0_30px_70px_rgba(255,105,180,0.4)]"
        style={{ animation: "fadeIn 1s ease-out" }}
      >
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-4 py-1 rounded-full text-sm shadow-lg">
          FlorTech Login
        </div>

        <Formik
          initialValues={{ email: '', password: '' }}
          validate={validateFormLogin}
          onSubmit={async (values) => {
            try {
              const response = await login(values);
              if (response?.token && response?.user) {
                setUserData({ token: response.token, user: response.user });
                await Swal.fire({
                  icon: "success",
                  title: "Login Successful",
                  text: "Welcome back!",
                  confirmButtonColor: "#ec4899",
                });
                router.push("/");
              } else {
                await Swal.fire({
                  icon: "error",
                  title: "Login Failed",
                  text: "Invalid email or password.",
                  confirmButtonColor: "#ef4444",
                });
              }
            } catch (error) {
              await Swal.fire({
                icon: "error",
                title: "Error",
                text: "An unexpected error occurred during login.",
                confirmButtonColor: "#ef4444",
              });
              console.error("Login error:", error);
            }
          }}
        >
          {({ isValid, dirty, handleSubmit }) => (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Email</label>
                <Field
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Password</label>
                <Field
                  type="password"
                  name="password"
                  placeholder=""
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <button
                type="submit"
                disabled={!(isValid && dirty)}
                className="w-full bg-gradient-to-r from-pink-500 via-pink-400 to-pink-600 hover:from-pink-600 hover:to-pink-500 transition-all text-white font-semibold py-2 px-4 rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
              >
                <span className="relative z-10">Log In</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl blur-sm" />
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LoginViews;