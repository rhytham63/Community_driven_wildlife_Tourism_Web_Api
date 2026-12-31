"use client";

import "reflect-metadata";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import FormField from "./FormField";
import PasswordStrength from "./PasswordStrength";
import SubmitButton from "./SubmitButton";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({ resolver });

  const password = useWatch({ control, name: "password" }) ?? "";

  const onValid = (data: RegisterDto) => {
    console.log("Register form values:", {
      ...data,
      password: "(hidden)",
      confirmPassword: "(hidden)",
    });
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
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
        hint={
          <div className="space-y-1.5">
            <PasswordStrength id="password-strength" password={password} />
            <p className="text-xs text-muted">
              8 or more characters, with a letter and a number.
            </p>
          </div>
        }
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
