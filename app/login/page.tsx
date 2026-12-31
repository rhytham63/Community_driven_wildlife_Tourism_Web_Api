import Link from "next/link";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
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
            href="/register"
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            Create account
          </Link>
        </nav>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600 mb-6">
            Sign in to your account to continue.
          </p>
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Forgot your password?{" "}
          <Link href="/forget-password" className="text-blue-600 font-medium hover:text-blue-700">
            Reset it
          </Link>
        </p>
      </div>
    </div>
  );
}
