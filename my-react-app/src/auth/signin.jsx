import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";



export default function Signin() {
  const {
    register,
    handleSubmit,
    watch,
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
        className="flex flex-col gap-5 w-full max-w-xl bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-slate-50">Sign up Form</h1>

        {/* Full name and email */}
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1 flex flex-col gap-1.5">
            <label htmlFor="fullName" className="text-sm font-medium text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.fullName
                  ? "border-rose-500/60 focus:ring-rose-500/30"
                  : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
                }`}
              {...register("fullName", {
                required: "Full name is required",
                minLength: { value: 2, message: "Enter your full name" },
              })}
            />
            {errors.fullName && (
              <p className="text-xs text-rose-400">{errors.fullName.message}</p>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-1.5">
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
        </div>

        {/* Phone and department */}
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1 flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-slate-300">
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.phone
                  ? "border-rose-500/60 focus:ring-rose-500/30"
                  : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
                }`}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9+\-\s()]{7,15}$/,
                  message: "Enter a valid phone number",
                },
              })}
            />
            {errors.phone && (
              <p className="text-xs text-rose-400">{errors.phone.message}</p>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-1.5">
            <label htmlFor="department" className="text-sm font-medium text-slate-300">
              Department
            </label>
            <input
              type="text"
              id="department"
              className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.department
                  ? "border-rose-500/60 focus:ring-rose-500/30"
                  : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
                }`}
              {...register("department", {
                required: "Department is required",
              })}
            />
            {errors.department && (
              <p className="text-xs text-rose-400">{errors.department.message}</p>
            )}
          </div>
        </div>



<div className="grid md:grid-cols-2 gap-5">

  {/* Role */}
  <div className="flex flex-col">
    <label
      htmlFor="role"
      className="mb-2 text-sm font-medium text-slate-700"
    >
      Role
    </label>

    <input
      id="role"
      type="text"
      placeholder="e.g. Administrator"
      className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
      {...register("role", {
        required: "Your role is required",
      })}
    />

    {errors.role && (
      <p className="mt-1 text-sm text-red-500">
        {errors.role.message}
      </p>
    )}
  </div>

  {/* Profile Picture */}
  <div className="flex flex-col">
    <label
      htmlFor="profilePicture"
      className="mb-2 text-sm font-medium text-slate-700"
    >
      Profile Picture
    </label>

    <input
      id="profilePicture"
      type="file"
      accept="image/*"
      className="rounded-lg border border-slate-300 px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white hover:file:bg-blue-700"
    />
  </div>

</div>


        {/* Password and confirm password */}
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1 flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-slate-300">
              Create Password
            </label>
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

          <div className="flex-1 flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-300">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className={`rounded-lg border bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:ring-2 ${errors.confirmPassword
                  ? "border-rose-500/60 focus:ring-rose-500/30"
                  : "border-slate-800 focus:border-blue-500/60 focus:ring-blue-500/20"
                }`}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-rose-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 rounded-lg bg-blue-700 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-600 cursor-pointer"
        >
          Submit
        </button>

         {/* Check if have an acount */}
      <div>
        <p className="text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
      </form>


         

    </main>
  );
}