"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import {
  claimUsernameAndCreateProfile,
  getUserProfile,
  isUsernameAvailable,
} from "@/lib/firestore";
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

export default function RegisterPage() {
  const { user, signUp, signInWithGoogle, signOut } = useAuth();
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // If a Google-authenticated user lands here without a profile yet, prefill their name
  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const existing = await getUserProfile(user.uid);
      if (!active) return;
      if (existing) {
        router.replace("/dashboard");
      } else if (user.displayName && !displayName) {
        setDisplayName(user.displayName);
      }
    })();
    return () => {
      active = false;
    };
  }, [user, router, displayName]);

  const usernameValid = /^[a-z0-9_]{3,20}$/.test(username);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!usernameValid) {
      setError("Username must be 3-20 characters: lowercase letters, numbers, underscores.");
      return;
    }
    setSubmitting(true);
    try {
      const available = await isUsernameAvailable(username);
      if (!available) {
        setError("That username is taken. Try another.");
        setSubmitting(false);
        return;
      }

      if (user) {
        // Complete onboarding for already-authenticated Google user
        await claimUsernameAndCreateProfile(user.uid, username, displayName);
      } else {
        const newUser = await signUp(email, password);
        await claimUsernameAndCreateProfile(newUser.uid, username, displayName);
      }
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message === "USERNAME_TAKEN" ? "That username is taken. Try another." : message);
      setSubmitting(false);
    }
  }

  async function handleGoogleSignup() {
    setError("");
    setSubmitting(true);
    try {
      const gUser = await signInWithGoogle();
      const existing = await getUserProfile(gUser.uid);
      if (existing) {
        router.push("/dashboard");
      } else {
        if (gUser.displayName) setDisplayName(gUser.displayName);
        setSubmitting(false);
      }
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-closed-by-user") {
        setSubmitting(false);
        return;
      }
      setError("Could not continue with Google. Make sure Google sign-in is enabled in Firebase.");
      setSubmitting(false);
    }
  }

  const isOnboardingGoogleUser = Boolean(user);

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
            {isOnboardingGoogleUser ? "Choose your handle" : "Claim your page"}
          </h1>
          <p className="text-xs text-muted mb-5">
            {isOnboardingGoogleUser
              ? `Signed in as ${user?.email}. Pick a unique URL to launch your page.`
              : "Create a clean, minimal personal micro-website."}
          </p>

          {!isOnboardingGoogleUser && (
            <>
              <button
                type="button"
                onClick={handleGoogleSignup}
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
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label
                className="block text-[11px] font-semibold text-muted uppercase tracking-wider mb-1"
                style={{ fontFamily: "var(--font-label)" }}
              >
                Display Name
              </label>
              <TextInput
                placeholder="Jane Doe"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                className="block text-[11px] font-semibold text-muted uppercase tracking-wider mb-1"
                style={{ fontFamily: "var(--font-label)" }}
              >
                Handle / URL
              </label>
              <div className="flex items-center bg-surface border border-border rounded-lg overflow-hidden focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/20 transition-all">
                <span className="pl-3 text-xs text-muted font-mono select-none">
                  blynk.page/
                </span>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                  placeholder="yourname"
                  required
                  className="flex-1 bg-transparent py-2.5 sm:py-2 pr-3 text-base sm:text-sm font-mono outline-none text-text placeholder:text-muted/50"
                />
              </div>
            </div>

            {!isOnboardingGoogleUser && (
              <>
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
                  <label
                    className="block text-[11px] font-semibold text-muted uppercase tracking-wider mb-1"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    Password (min 6 chars)
                  </label>
                  <TextInput
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
              </>
            )}

            {error && <p className="text-xs text-rose-500 pt-1">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-accent text-accent-contrast font-medium rounded-full py-2.5 text-xs hover:opacity-90 transition-opacity disabled:opacity-50 mt-2 shadow-xs active:scale-[0.99]"
            >
              {submitting
                ? "Creating your page…"
                : isOnboardingGoogleUser
                ? "Launch my page"
                : "Create my page"}
            </button>
          </form>

          {isOnboardingGoogleUser ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="w-full text-xs text-muted hover:text-text mt-4 text-center underline"
            >
              Use a different account
            </button>
          ) : (
            <p className="text-xs text-muted mt-5 text-center">
              Already have an account?{" "}
              <Link href="/login" className="text-text underline hover:opacity-80 font-medium">
                Sign in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
