import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const getDashboardPath = (role) => {
    if (role === "admin") return "/admin/dashboard";
    return "/dashboard";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const user = await login(email, password);
      navigate(getDashboardPath(user.role));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const spring = { type: "spring", stiffness: 300, damping: 30 };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-transparent px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={spring}
        className="flex w-full max-w-4xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl md:flex-row"
      >
        {/* Left Section - Login Form */}
        <div className="flex flex-1 flex-col justify-center rounded-[26px] border border-slate-200 bg-slate-50 px-8 py-10 md:rounded-l-[26px] md:rounded-r-none md:border-r-0 md:px-16">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8 flex justify-center md:justify-start">
              <div className="rounded-xl bg-slate-100 p-2">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-slate-900"
                >
                  <path
                    d="M7 8H5C3.34315 8 2 9.34315 2 11V13C2 14.6569 3.34315 16 5 16H7M17 8H19C20.6569 8 22 9.34315 22 11V13C22 14.6569 20.6569 16 19 16H17M8 12H16"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <h1 className="mb-2 text-2xl font-semibold tracking-tight text-slate-900">
              Welcome Back
            </h1>
            <p className="mb-8 text-sm text-slate-600">
              Sign in to your account to continue exploring clubs and events.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider uppercase text-slate-500">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-2xl border-[1.5px] border-slate-200 bg-white px-5 py-3.5 text-sm text-slate-900 transition-all outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider uppercase text-slate-500">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-2xl border-[1.5px] border-slate-200 bg-white px-5 py-3.5 text-sm text-slate-900 transition-all outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center rounded-2xl bg-slate-900 px-8 py-4 text-sm font-bold text-white shadow-xl transition-all hover:bg-slate-800"
              >
                Sign In
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Don&apos;t have an account?{" "}
              <Link className="font-semibold text-slate-900" to="/signup">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Right Section - Visual */}
        <div className="relative hidden flex-1 flex-col items-center justify-center rounded-[26px] border border-black/5 bg-[#F4F4F4] p-12 transition-colors duration-500 md:flex md:rounded-l-none md:rounded-r-[26px] md:border-l-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 -mb-5 rounded-2xl border border-[#E5E5E5] bg-white px-4 py-2 text-center text-xs font-medium text-black shadow-lg"
          >
            <p>Club Management Made Easy</p>
            <p className="text-[10px] font-normal opacity-60">
              Connect with your community
            </p>
          </motion.div>

          <motion.div
            layout
            className="relative my-8 flex aspect-square w-full max-w-72 flex-col items-center justify-center rounded-[32px] border-2 border-[#E5E5E5] bg-white p-8 shadow-sm transition-all"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 shadow-inner">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                className="text-zinc-400"
              >
                <path
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="mb-6 flex items-center gap-2">
              <span className="text-sm font-bold text-[#1A1A1A]">
                Your Clubs
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0 text-emerald-500"
              >
                <path
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="w-full space-y-2 opacity-20">
              <div className="h-1.5 w-full rounded-full bg-black" />
              <div className="mx-auto h-1.5 w-2/3 rounded-full bg-black" />
            </div>
          </motion.div>

          <p className="max-w-64 text-center text-xs leading-relaxed text-gray-500">
            Join clubs, participate in events, and connect with like-minded
            people in your community.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
