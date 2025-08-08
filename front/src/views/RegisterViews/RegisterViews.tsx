'use client';

import { Field, Formik, ErrorMessage } from "formik";
import { validationSchema } from "@/lib/validate";
import { register } from "@/services/authService";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const RegisterViews = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-white flex items-start justify-center pt-10 px-4">
      <div
        className="w-full max-w-md min-h-[600px] p-6 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_20px_50px_rgba(255,105,180,0.3)] border border-pink-300 ring-2 ring-pink-200 animate-fadeIn transform transition duration-500 hover:scale-[1.01] hover:shadow-[0_30px_70px_rgba(255,105,180,0.4)] overflow-visible"
      >
        <h2 className="text-center text-2xl font-semibold text-pink-600 mb-6">FlorTech Registration</h2>

        <Formik
          initialValues={{ email: '', password: '', name: '', address: '', phone: '' }}
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            try {
              const result = await register(values);
              if (result) {
                await Swal.fire({
                  icon: "success",
                  title: "Registration successful",
                  text: "You can now log in",
                  confirmButtonColor: "#ec4899"
                });
                router.push("/login");
              } else {
                Swal.fire({
                  icon: "error",
                  title: "Error",
                  text: "User registration failed",
                  confirmButtonColor: "#ef4444"
                });
              }
            } catch (error) {
              console.error("Registration error:", error);
              Swal.fire({
                icon: "error",
                title: "Error",
                text: "An unexpected error occurred",
                confirmButtonColor: "#ef4444"
              });
            }
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
              {/* Email */}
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

              {/* Password */}
              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Password</label>
                <Field
                  type="password"
                  name="password"
                  placeholder="********"
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* Name */}
              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Full name</label>
                <Field
                  type="text"
                  name="name"
                  placeholder="Full name"
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* Address */}
              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Address</label>
                <Field
                  type="text"
                  name="address"
                  placeholder="Street and number"
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="address" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* Phone */}
              <div className="flex flex-col">
                <label className="text-sm text-pink-600 font-medium mb-1">Phone</label>
                <Field
                  type="text"
                  name="phone"
                  placeholder="11 1234 5678"
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                />
                <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="mt-4 bg-gradient-to-r from-pink-500 via-pink-400 to-pink-600 hover:from-pink-600 hover:to-pink-500 transition-all text-white font-semibold py-2 px-4 rounded-xl shadow-md hover:shadow-lg relative overflow-hidden"
              >
                <span className="relative z-10">Register</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl blur-sm" />
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default RegisterViews;
