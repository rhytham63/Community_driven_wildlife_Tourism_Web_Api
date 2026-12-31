import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <>
      <h1 className="font-display text-center text-4xl font-semibold tracking-tight text-forest-700 lg:text-[2.6rem]">
        Welcome back
      </h1>
      <p className="mb-8 mt-2 text-center text-[15px] text-muted">
        Log in to continue your wildlife adventure
      </p>

      <LoginForm />

      <p className="mt-8 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-forest-600 transition hover:text-forest-800"
        >
          Sign Up
        </Link>
      </p>
    </>
  );
}
