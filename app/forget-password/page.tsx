import Link from "next/link";
import ForgetPasswordForm from "@/components/forms/ForgetPasswordForm";

export default function ForgetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full">
        <nav className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Wildlife Tourism Frontend
          </Link>
          <Link
            href="/login"
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            Back to login
          </Link>
        </nav>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Forget Password</h1>
          <p className="text-gray-600 mb-6">
            Enter your email and we will send you a reset link.
          </p>
          <ForgetPasswordForm />
        </div>
      </div>
    </div>
  );
}
