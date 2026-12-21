import Link from "next/link";
import { enrollAdmin } from "./actions";

export default function SignUpPage() {
  return (
    <main className="auth-shell">
      <div className="auth-card">
        <Link className="auth-brand" href="/">ROYALTY <span>FUSION</span></Link>
        <p className="eyebrow">ADMINISTRATOR ENROLMENT</p>
        <h1>Create your access.</h1>
        <p className="muted">Only an email address pre-approved in the private deployment settings can enrol.</p>
        <form action={enrollAdmin} className="auth-form">
          <label>Your name<input name="name" type="text" autoComplete="name" required /></label>
          <label>Approved email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Create password<input name="password" type="password" autoComplete="new-password" minLength={12} required /></label>
          <button className="button button-primary" type="submit">Create administrator access</button>
        </form>
        <Link className="text-link" href="/auth/sign-in">Already enrolled? Sign in</Link>
      </div>
    </main>
  );
}
