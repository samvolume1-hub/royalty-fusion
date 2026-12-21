"use client";
import { useActionState } from "react";
import { signInWithEmail } from "./sign-in/actions";
export default function SignInForm() {
  const [state, formAction, pending] = useActionState(signInWithEmail, null);
  return <form action={formAction} className="auth-form">
    <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
    {state?.error && <p className="status-message" role="alert">{state.error}</p>}
    <button className="button button-primary" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
  </form>;
}
