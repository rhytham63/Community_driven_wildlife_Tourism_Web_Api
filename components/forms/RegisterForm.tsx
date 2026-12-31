"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { RegisterDto } from "@/lib/validators/register.dto";

type RegisterFormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: classValidatorResolver(RegisterDto),
    mode: "onChange",
  });

  const onSubmit = (data: RegisterFormData) => {
    alert("Ready to send to backend");
    console.log("Register form data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full max-w-md">
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name
        </label>
        <input
          id="fullName"
          {...register("fullName")}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.fullName ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500"
          }`}
          placeholder="Enter your full name"
        />
        {errors.fullName && (
          <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.email ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500"
          }`}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.password ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500"
          }`}
          placeholder="••••••••"
        />
        {errors.password && (
          <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.confirmPassword ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500"
          }`}
          placeholder="••••••••"
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-600 mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
      >
        {isSubmitting ? "Creating account..." : "Register"}
      </button>
    </form>
  );
}
