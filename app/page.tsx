import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <nav className="w-full max-w-4xl flex items-center justify-between px-6 py-4 mb-12">
        <div className="text-2xl font-bold text-blue-600">Wildlife Tourism Frontend</div>
        <div className="space-x-6">
          <Link href="/" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link href="/login" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Login
          </Link>
          <Link href="/register" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Register
          </Link>
          <Link href="/forget-password" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Forget Password
          </Link>
        </div>
      </nav>

      <main className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to Wildlife Tourism Frontend
        </h1>
        <p className="text-lg text-gray-600 mb-10">
          A simple authentication frontend built with Next.js, React Hook Form,
          and class-validator.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="/login"
            className="group relative p-8 bg-white border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all"
          >
            <div className="absolute inset-0 bg-blue-100/50 group-hover:bg-blue-100 transition-all rounded-xl opacity-0 group-hover:opacity-100"></div>
            <h3 className="text-xl font-semibold text-gray-900 z-10 relative">Login</h3>
            <p className="text-gray-500 text-sm z-10 relative mt-2">Sign in to your account</p>
          </a>
          <a
            href="/register"
            className="group relative p-8 bg-white border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all"
          >
            <div className="absolute inset-0 bg-blue-100/50 group-hover:bg-blue-100 transition-all rounded-xl opacity-0 group-hover:opacity-100"></div>
            <h3 className="text-xl font-semibold text-gray-900 z-10 relative">Register</h3>
            <p className="text-gray-500 text-sm z-10 relative mt-2">Create a new account</p>
          </a>
          <a
            href="/forget-password"
            className="group relative p-8 bg-white border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all"
          >
            <div className="absolute inset-0 bg-blue-100/50 group-hover:bg-blue-100 transition-all rounded-xl opacity-0 group-hover:opacity-100"></div>
            <h3 className="text-xl font-semibold text-gray-900 z-10 relative">Forget Password</h3>
            <p className="text-gray-500 text-sm z-10 relative mt-2">Reset your password</p>
          </a>
        </div>
      </main>
    </div>
  );
}
