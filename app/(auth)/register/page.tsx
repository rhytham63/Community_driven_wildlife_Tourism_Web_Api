import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="font-display text-center text-4xl font-semibold tracking-tight text-forest-700 lg:text-[2.6rem]">
        Create Account
      </h1>
      <p className="mb-8 mt-2 text-center text-[15px] text-muted">
        Join and start spotting wildlife
      </p>

      <RegisterForm />

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-forest-600 transition hover:text-forest-800"
        >
          Log in
        </Link>
      </p>
    </>
  );
}
