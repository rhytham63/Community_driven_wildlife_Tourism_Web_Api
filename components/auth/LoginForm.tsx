"use client";

import "reflect-metadata";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import { GoogleIcon } from "@/components/ui/icons";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({ resolver });

  const onValid = (data: LoginDto) => {
    console.log("Login form values:", { ...data, password: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-5">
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
