import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      animal="rhino"
      title="Create Account"
      subtitle="Join and start spotting wildlife"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-forest-600 transition hover:text-forest-800"
          >
            Log in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
