"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@/lib/validation";
import { ForgetPasswordDto } from "@/lib/validators/forget-password.dto";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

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

      <div className="pt-1">
        <SubmitButton loading={isSubmitting}>Send Reset Link</SubmitButton>
      </div>
    </form>
  );
}
