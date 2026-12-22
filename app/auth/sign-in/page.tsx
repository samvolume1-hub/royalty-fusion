import Link from "next/link";
import SignInForm from "../sign-in-form";
export default function SignInPage() {
  return <main className="auth-shell"><div className="auth-card">
    <Link className="auth-brand" href="/">ROYALTY <span>FUSION</span></Link>
    <p className="eyebrow">PRIVATE ACCESS</p><h1>Welcome back.</h1>
    <p className="muted">Sign in to manage your Royalty portfolio.</p>
    <SignInForm />
    <Link className="text-link" href="/">Back to the portfolio</Link>
  </div></main>;
}
