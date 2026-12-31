import type { Metadata } from "next";
import Link from "next/link";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="font-display text-center text-4xl font-semibold tracking-tight text-forest-700 lg:text-[2.6rem]">
        Forgot password?
      </h1>
      <p className="mb-8 mt-2 text-center text-[15px] text-muted">
        Enter your email and we&apos;ll send you a secure reset link
      </p>

      <ForgetPasswordForm />

      <p className="mt-8 text-center text-sm text-muted">
        Remembered it?{" "}
        <Link
          href="/login"
          className="font-semibold text-forest-600 transition hover:text-forest-800"
        >
          Back to log in
        </Link>
      </p>
    </>
  );
}
