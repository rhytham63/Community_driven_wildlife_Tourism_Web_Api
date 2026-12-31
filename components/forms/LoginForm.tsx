"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { LoginDto } from "@/lib/validators/login.dto";
import { GoogleIcon } from "@/components/ui/icons";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField
        id="email"
        label="Email"
        type="email"
        icon="mail"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <FormField
        id="password"
        label="Password"
        type="password"
        icon="lock"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        labelAction={
          <Link
            href="/forget-password"
            className="text-sm font-semibold text-forest-600 transition hover:text-forest-800"
          >
            Forgot Password?
          </Link>
        }
        {...register("password")}
      />

      <div className="pt-1">
        <SubmitButton loading={isSubmitting}>Log In</SubmitButton>
      </div>

      <div className="flex items-center gap-4 py-1 text-sm text-muted">
        <span className="h-px flex-1 bg-forest-900/10" />
        <span>or</span>
        <span className="h-px flex-1 bg-forest-900/10" />
      </div>

      <button
        type="button"
        className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-forest-900/10 bg-white text-[15px] font-medium text-muted transition hover:bg-forest-50"
      >
        <GoogleIcon className="h-5 w-5" />
        Continue with google
      </button>
    </form>
  );
}
