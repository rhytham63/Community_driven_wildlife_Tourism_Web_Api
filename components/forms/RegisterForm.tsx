"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { RegisterDto } from "@/lib/validators/register.dto";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormField
        id="fullName"
        label="Full Name"
        type="text"
        icon="none"
        placeholder="Full Name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register("fullName")}
      />

      <FormField
        id="email"
        label="Email"
        type="email"
        icon="mail"
        placeholder="Email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <FormField
        id="password"
        label="Password"
        type="password"
        icon="lock"
        placeholder="Password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <FormField
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        icon="lock"
        placeholder="Confirm Password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <div className="pt-2">
        <SubmitButton loading={isSubmitting}>Sign Up</SubmitButton>
      </div>
    </form>
  );
}
