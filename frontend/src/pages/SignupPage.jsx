import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "../context/AuthContext";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const getDashboardPath = (role) => {
    if (role === "admin") return "/admin/dashboard";
    return "/dashboard";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const user = await signup(name, email, password);
      navigate(getDashboardPath(user.role));
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 px-6 py-20">
      <Card className="w-full max-w-xl rounded-[32px] border border-slate-200 bg-white/95 p-10 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.2)]">
        <div className="mb-8 space-y-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary text-xl font-semibold text-white shadow-lg">
            C
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Create an account
            </h1>
            <p className="mt-2 text-slate-600">
              Join your campus community and start exploring clubs and events.
            </p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                className="form-field mt-3"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                className="form-field mt-3"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                className="form-field mt-3"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button
            type="submit"
            variant="default"
            size="lg"
            className="w-full rounded-3xl py-4 text-sm font-semibold"
          >
            Create account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link className="font-semibold text-slate-900" to="/login">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default SignupPage;
