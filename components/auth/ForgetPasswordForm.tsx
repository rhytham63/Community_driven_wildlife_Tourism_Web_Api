"use client";

import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordDto>({ resolver });

  const onValid = (data: ForgetPasswordDto) => {
    console.log("Forget password form values:", data);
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

      <div className="pt-1">
        <SubmitButton loading={isSubmitting}>Send Reset Link</SubmitButton>
      </div>
    </form>
  );
}
