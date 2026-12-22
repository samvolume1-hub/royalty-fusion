import Link from "next/link";
import SignUpForm from "../sign-up-form";
export default function SignUpPage() {
  return <main className="auth-shell"><div className="auth-card">
    <Link className="auth-brand" href="/">ROYALTY <span>FUSION</span></Link>
    <p className="eyebrow">ADMINISTRATOR ENROLMENT</p><h1>Create your access.</h1>
    <p className="muted">Only an email address pre-approved in the private deployment settings can enrol.</p>
    <SignUpForm />
    <Link className="text-link" href="/auth/sign-in">Already enrolled? Sign in</Link>
  </div></main>;
}
