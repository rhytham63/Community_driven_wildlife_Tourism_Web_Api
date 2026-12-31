"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { LoginDto } from "@/lib/validators/login.dto";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: classValidatorResolver(LoginDto),
    mode: "onChange",
  });

  const onSubmit = (data: LoginFormData) => {
    alert("Ready to send to backend");
    console.log("Login form data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full max-w-md">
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
      >
        {isSubmitting ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
