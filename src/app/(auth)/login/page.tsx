"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { getUserProfile } from "@/lib/firestore";
import { TextInput, ThemeToggle } from "@/components/ui";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.14H1.02v3.14C3.05 21.2 7.23 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.03A7.2 7.2 0 0 1 4.65 12c0-.7.13-1.39.38-2.03V6.83H1.02A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.02 5.17l4.01-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.23 0 3.05 2.8 1.02 6.83l4.01 3.14c.98-2.95 3.73-5.22 6.97-5.22Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const { signIn, signInWithGoogle, resetPassword } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      const user = await signIn(email, password);
      const profile = await getUserProfile(user.uid);
      router.push(profile ? "/dashboard" : "/register");
    } catch {
      setError("Invalid email or password. Please check your credentials and try again.");
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      const user = await signInWithGoogle();
      const profile = await getUserProfile(user.uid);
      router.push(profile ? "/dashboard" : "/register");
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-closed-by-user") {
        setSubmitting(false);
        return;
      }
      setError("Could not sign in with Google. Make sure Google sign-in is enabled in Firebase.");
      setSubmitting(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setNotice("");
    if (!email.trim()) {
      setError("Enter your email address above first to receive a password reset link.");
      return;
    }
    try {
      await resetPassword(email.trim());
      setNotice("Password reset link sent! Check your inbox.");
    } catch {
      setError("Could not send reset email. Verify the email address is correct.");
    }
  }

  return (
    <div className="min-h-[100dvh] bg-canvas text-text flex items-center justify-center p-4 py-8 transition-colors">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <Link href="/" className="text-xs text-muted hover:text-text transition-colors p-1">
            ← Home
          </Link>
          <ThemeToggle />
        </div>

        <div className="bg-surface border border-border p-5 sm:p-6 rounded-3xl shadow-xs">
          <h1
            className="text-lg sm:text-xl font-semibold tracking-tight mb-1 text-text"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Welcome back
          </h1>
          <p className="text-xs text-muted mb-5">Sign in to edit and manage your bio page.</p>

          {/* Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={submitting}
            className="w-full bg-surface hover:bg-surface-raised border border-border text-text font-medium rounded-full py-2.5 text-xs transition-colors shadow-2xs flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-50"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/80" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
              <span className="bg-surface px-2.5 text-muted">or with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label
                className="block text-[11px] font-semibold text-muted uppercase tracking-wider mb-1"
                style={{ fontFamily: "var(--font-label)" }}
              >
                Email
              </label>
              <TextInput
                type="email"
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  className="block text-[11px] font-semibold text-muted uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] text-muted hover:text-text underline transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <TextInput
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-xs text-rose-500 pt-1">{error}</p>}
            {notice && <p className="text-xs text-emerald-600 dark:text-emerald-400 pt-1">{notice}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-accent text-accent-contrast font-medium rounded-full py-2.5 text-xs hover:opacity-90 transition-opacity disabled:opacity-50 mt-2 shadow-xs active:scale-[0.99]"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="text-xs text-muted mt-5 text-center">
            Don&apos;t have a page yet?{" "}
            <Link href="/register" className="text-text underline hover:opacity-80 font-medium">
              Claim yours
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
