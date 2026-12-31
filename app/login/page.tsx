import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell
      animal="tiger"
      title="Welcome back"
      subtitle="Log in to continue your wildlife adventure"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-forest-600 transition hover:text-forest-800"
          >
            Sign Up
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
