"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { ForgetPasswordDto } from "@/lib/validators/forget-password.dto";

type ForgetPasswordFormData = {
  email: string;
};

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordFormData>({
    resolver: classValidatorResolver(ForgetPasswordDto),
    mode: "onChange",
  });

  const onSubmit = (data: ForgetPasswordFormData) => {
    alert("Ready to send to backend");
    console.log("Forget password form data:", data);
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
      >
        {isSubmitting ? "Sending reset link..." : "Send Reset Link"}
      </button>
    </form>
  );
}
