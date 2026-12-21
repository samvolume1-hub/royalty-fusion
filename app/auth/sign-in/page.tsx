import Link from "next/link";
import { signInWithEmail } from "./actions";

export default function SignInPage() {
  return (
    <main className="auth-shell">
      <div className="auth-card">
        <Link className="auth-brand" href="/">ROYALTY <span>FUSION</span></Link>
        <p className="eyebrow">PRIVATE ACCESS</p>
        <h1>Welcome back.</h1>
        <p className="muted">Sign in to manage your Royalty portfolio.</p>
        <form action={signInWithEmail} className="auth-form">
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
          <button className="button button-primary" type="submit">Sign in</button>
        </form>
        <Link className="text-link" href="/">Back to the portfolio</Link>
      </div>
    </main>
  );
}
