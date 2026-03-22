import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { LOGO_URL } from "@/lib/logo";

export default function Login() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginMutation = trpc.resources.adminLogin.useMutation({
    onSuccess: (data) => {
      sessionStorage.setItem("kritrim_admin_token", data.token);
      sessionStorage.setItem("kritrim_user", username);
      setLoading(false);
      setError("");
      setLocation("/");
    },
    onError: (err) => {
      setError(err.message || "Invalid credentials. Please try again.");
      setLoading(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }
    setLoading(true);
    setError("");
    loginMutation.mutate({ username, password });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Kritrim-ai" className="h-12 w-12 sm:h-14 sm:w-14 object-contain" />
              <span className="text-base sm:text-lg font-bold tracking-wide text-gray-900">Kritrim-ai</span>
            </Link>
            <Link href="/" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
              BACK TO HOME
            </Link>
          </div>
        </div>
      </header>

      {/* LOGIN FORM */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <img src={LOGO_URL} alt="Kritrim-ai" className="h-20 w-20 object-contain mx-auto mb-4" />
            <h2 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-sm text-gray-500">Sign in to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">
                USER ID
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                placeholder="Enter your user ID"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">
                PASSWORD
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gray-900 text-white text-xs font-bold tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-md"
            >
              {loading ? "SIGNING IN..." : "LOGIN"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
              Need access? Contact us at{" "}
              <a
                href="https://wa.me/916281145889?text=Hi%20Kritrim-ai%2C%20I%20need%20access%20to%20the%20platform."
                className="text-gray-900 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 628 114 5889
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
