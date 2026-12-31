import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import ForgetPasswordForm from "@/components/forms/ForgetPasswordForm";

export default function ForgetPasswordPage() {
  return (
    <AuthShell
      animal="tiger"
      title="Forgot password?"
      subtitle="Enter your email and we'll send you a secure reset link"
      footer={
        <>
          Remembered it?{" "}
          <Link
            href="/login"
            className="font-semibold text-forest-600 transition hover:text-forest-800"
          >
            Back to log in
          </Link>
        </>
      }
    >
      <ForgetPasswordForm />
    </AuthShell>
  );
}
