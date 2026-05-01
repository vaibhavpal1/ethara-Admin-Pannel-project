import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../lib/api";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/components/ui/toast";
import { getApiErrorMessage } from "@/lib/apiError";

export function Login() {
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await login({ email, password });
      localStorage.setItem("token", res.data.token);
      await refresh();
      toast({
        type: "success",
        title: "Logged in",
        description: "Welcome back",
      });
      navigate("/tasks", { replace: true });
    } catch (err: any) {
      const msg = getApiErrorMessage(err, "Login failed");
      setError(msg);
      toast({ type: "error", title: "Login failed", description: msg });
    }
  };

  return (
    <div className="flex flex-col gap-stack-lg">
      <div className="flex flex-col gap-stack-sm text-center lg:text-left">
        <h1 className="font-display-lg text-display-lg text-on-surface">
          Welcome back
        </h1>
        <p className="font-body-base text-body-base text-on-surface-variant">
          Log in to your workspace to continue.
        </p>
      </div>

      <form className="flex flex-col gap-stack-md" onSubmit={handleSignIn}>
        <div className="flex flex-col gap-stack-sm">
          <label
            htmlFor="email"
            className="font-label-caps text-label-caps text-on-surface-variant uppercase ml-1"
          >
            Email Address
          </label>
          <div className="relative group/input">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within/input:text-primary-container transition-colors">
              mail
            </span>
            <input
              type="email"
              id="email"
              placeholder="name@company.com"
              className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-3 pl-10 pr-4 font-body-base text-body-base text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary-container focus:bg-surface-container/40 focus:ring-1 focus:ring-primary-container/20 transition-all duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="flex flex-col gap-stack-sm">
          <div className="flex justify-between items-center ml-1">
            <label
              htmlFor="password"
              className="font-label-caps text-label-caps text-on-surface-variant uppercase"
            >
              Password
            </label>
            <a
              href="#"
              className="font-label-caps text-label-caps text-primary-container hover:text-primary transition-colors"
            >
              Forgot?
            </a>
          </div>
          <div className="relative group/input">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within/input:text-primary-container transition-colors">
              lock
            </span>
            <input
              type="password"
              id="password"
              placeholder="Password"
              className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-3 pl-10 pr-4 font-body-base text-body-base text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary-container focus:bg-surface-container/40 focus:ring-1 focus:ring-primary-container/20 transition-all duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-stack-sm w-full bg-primary-container hover:bg-primary text-on-primary-container font-label-caps text-label-caps py-3.5 rounded-lg transition-all duration-300 shadow-[0_0_12px_rgba(160,120,255,0.2)] hover:shadow-[0_0_20px_rgba(208,188,255,0.4)] flex justify-center items-center gap-2 group uppercase tracking-widest relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <span>Sign In</span>
          <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </button>
      </form>

      {error && (
        <p className="text-error text-center font-body-sm mt-stack-sm">
          {error}
        </p>
      )}
      <p className="font-body-sm text-body-sm text-on-surface-variant text-center mt-stack-sm">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="text-primary-container hover:text-primary transition-colors font-medium"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
