"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Film, LockKeyhole, Mail, UserRound, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

export default function AccountPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState(searchParams.get("error") ? "Your verification link could not be completed. Request a new one or sign in again." : "");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setBusy(true);

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) throw error;
        if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setNotice("Account created. Check your email for the verification link before signing in.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (error) throw error;
        router.replace("/");
        router.refresh();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Authentication could not be completed. Try again.";
      setNotice(message);
    } finally {
      setBusy(false);
    }
  }

  async function handlePasswordReset() {
    if (!email.trim()) {
      setNotice("Enter your email address first so we can send a password reset link.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/account`,
      });
      if (error) throw error;
      setNotice("If an account exists for that email, a password reset link has been sent.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Password reset could not be requested.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="account-shell">
      <header className="account-topbar">
        <a className="account-back" href="/" aria-label="Back to Dreambox"><ArrowLeft size={18} /> <span>Back to Dreambox</span></a>
        <a className="brand" href="/" aria-label="Dreambox home"><span className="brand-mark">D</span><span>DREAMBOX</span></a>
        <span className="account-top-note">YOUR CINEMA, YOUR WAY</span>
      </header>

      <div className="account-layout">
        <section className="account-story">
          <div className="account-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><Film size={42} strokeWidth={1.25} /></div>
            <span className="art-star star-one">✦</span>
            <span className="art-star star-two">✧</span>
          </div>
          <span className="section-kicker">STORIES WORTH STAYING FOR</span>
          <h1>Every story.<br /><em>A place to belong.</em></h1>
          <p>Sign in to keep your watchlist, continue where you stopped and make your next discovery.</p>
          <div className="account-benefits">
            <span><CheckCircle2 size={16} /> Your watchlist across devices</span>
            <span><CheckCircle2 size={16} /> Personal profiles and preferences</span>
            <span><CheckCircle2 size={16} /> Continue watching when playback launches</span>
          </div>
        </section>

        <section className="account-card" aria-labelledby="account-title">
          <div className="account-tabs" role="tablist" aria-label="Account access">
            <button type="button" role="tab" aria-selected={mode === "signin"} className={mode === "signin" ? "account-tab active" : "account-tab"} onClick={() => { setMode("signin"); setNotice(""); }}>Sign in</button>
            <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "account-tab active" : "account-tab"} onClick={() => { setMode("signup"); setNotice(""); }}>Create account</button>
          </div>
          <div className="account-card-heading">
            <span className="section-kicker">{mode === "signin" ? "WELCOME BACK" : "START YOUR DREAMBOX ACCOUNT"}</span>
            <h2 id="account-title">{mode === "signin" ? "Good to see you." : "Join Dreambox."}</h2>
            <p>{mode === "signin" ? "Enter your details to continue." : "Create an account to make Dreambox yours."}</p>
          </div>

          <form className="account-form" onSubmit={handleSubmit}>
            {mode === "signup" && <label className="account-field"><span>Full name</span><div className="field-control"><UserRound size={17} /><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required /></div></label>}
            <label className="account-field"><span>Email address</span><div className="field-control"><Mail size={17} /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></div></label>
            <label className="account-field"><span>Password</span><div className="field-control"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "signin" ? "Enter your password" : "Create a password"} minLength={8} required /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{mode === "signup" && <small>Use at least 8 characters.</small>}</label>
            {mode === "signin" && <button className="forgot-link" type="button" onClick={handlePasswordReset} disabled={busy}>Forgot password?</button>}
            <button className="account-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
          </form>

          {notice && <p className="account-notice" role="status">{notice}</p>}
          <p className="account-legal">By continuing, you agree to Dreambox's Terms of Service and Privacy Policy. These documents will be published before public launch.</p>
          <div className="account-security"><LockKeyhole size={14} /> Authentication and session security are managed by Supabase Auth.</div>
        </section>
      </div>
      <footer className="account-footer"><span>© 2026 Dreambox</span><span>Stories worth staying for.</span></footer>
    </main>
  );
}
