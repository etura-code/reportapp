import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <main className="h-screen flex justify-center items-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 w-full max-w-md bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-slate-50">Login</h1>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-slate-300">
            Work Email
          </label>
          <input
            type="email"
            id="email"
            className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.email
                ? "border-rose-500/60 focus:ring-rose-500/30"
                : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
              }`}
            {...register("email", {
              required: "Work email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className="text-xs text-rose-400">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-slate-300">
              Password
            </label>
          </div>
          <input
            type="password"
            id="password"
            className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.password
                ? "border-rose-500/60 focus:ring-rose-500/30"
                : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
              }`}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Use at least 8 characters" },
            })}
          />
          {errors.password && (
            <p className="text-xs text-rose-400">{errors.password.message}</p>
          )}
        </div>


          <Link
              to="/forgot-password"
              className="text-xs text-blue-400 hover:underline text-end"
            >
              Forgot password?
            </Link>
        <button
          type="submit"
          className="mt-2 rounded-lg bg-green-700 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-600 cursor-pointer"
        >
          Log In
        </button>

        {/* Check if new here */}
        <div>
          <p className="text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              to="/signin"
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </form>
    </main>
  );
}