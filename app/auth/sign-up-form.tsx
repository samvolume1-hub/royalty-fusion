"use client";
import { useActionState } from "react";
import { enrollAdmin } from "./sign-up/actions";
export default function SignUpForm() {
  const [state, formAction, pending] = useActionState(enrollAdmin, null);
  return <form action={formAction} className="auth-form">
    <label>Your name<input name="name" type="text" autoComplete="name" required /></label>
    <label>Approved email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Create password<input name="password" type="password" autoComplete="new-password" minLength={12} required /></label>
    {state?.error && <p className="status-message" role="alert">{state.error}</p>}
    <button className="button button-primary" type="submit" disabled={pending}>{pending ? "Creating access…" : "Create administrator access"}</button>
  </form>;
}
