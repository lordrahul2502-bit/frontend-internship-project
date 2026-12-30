import { FormEvent, useMemo, useState } from "react";

type FormValues = { name: string; email: string; message: string };
type FieldErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter at least 2 characters.";
  if (!emailPattern.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 12) errors.message = "Please add a little more detail (12 characters minimum).";
  return errors;
}

function Icon({ name }: { name: "mail" | "arrow" | "spark" | "check" | "pin" }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "mail") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
  if (name === "spark") return <svg {...common}><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/></svg>;
  if (name === "check") return <svg {...common}><path d="m5 12 4 4L19 6"/></svg>;
  return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}

export default function App() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid) return;
    setSubmitted(true);
    setValues(initialValues);
    setTouched({});
  }

  const fieldState = (field: keyof FormValues) =>
    touched[field] && errors[field] ? "invalid" : touched[field] && values[field].trim() ? "valid" : "";

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="topbar">
        <a className="brand" href="#" aria-label="Northstar home"><span className="brand-mark"><Icon name="spark" /></span><span>northstar<span className="brand-dot">.</span></span></a>
        <span className="availability"><i /> Available for select projects</span>
      </nav>

      <section className="contact-layout">
        <div className="intro">
          <div className="eyebrow"><span /> GET IN TOUCH</div>
          <h1>Good things<br />start with a <em>hello.</em></h1>
          <p className="intro-copy">Have a project in mind, a question, or just want to connect? Tell me a little about it. I’ll get back to you soon.</p>
          <div className="contact-detail">
            <div className="detail-icon"><Icon name="mail" /></div>
            <div><span className="detail-label">PREFER EMAIL?</span><a href="mailto:hello@northstar.studio">hello@northstar.studio</a></div>
          </div>
          <div className="detail-note"><Icon name="pin" /> Based in India · Working worldwide</div>
          <div className="intro-bottom"><span>01</span><div /><span>LET'S MAKE SOMETHING MATTER</span></div>
        </div>

        <section className="form-card" aria-labelledby="form-title">
          <div className="card-topline"><span>YOUR NEXT STEP</span><span className="secure-label"><span className="secure-dot" /> QUICK &amp; EASY</span></div>
          <h2 id="form-title">Send a message</h2>
          <p className="form-subtitle">A few details are all I need to get started.</p>

          {submitted && <div className="success-message" role="status"><span className="success-icon"><Icon name="check" /></span><span><strong>Message ready!</strong><small>This demo form is validated. Connect your email service to receive submissions.</small></span></div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Your name <span>*</span></label>
              <input id="name" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" value={values.name}
                className={fieldState("name")} aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? "name-error" : undefined}
                onChange={(e) => update("name", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, name: true }))} />
              {touched.name && errors.name && <small className="error-text" id="name-error">{errors.name}</small>}
            </div>
            <div className="field">
              <label htmlFor="email">Email address <span>*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email}
                className={fieldState("email")} aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                onChange={(e) => update("email", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, email: true }))} />
              {touched.email && errors.email && <small className="error-text" id="email-error">{errors.email}</small>}
            </div>
            <div className="field">
              <div className="label-row"><label htmlFor="message">Tell me about your project <span>*</span></label><small>12+ characters</small></div>
              <textarea id="message" name="message" rows={5} placeholder="A little context, your goals, timeline — anything that helps..." value={values.message}
                className={fieldState("message")} aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? "message-error" : undefined}
                onChange={(e) => update("message", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, message: true }))} />
              {touched.message && errors.message && <small className="error-text" id="message-error">{errors.message}</small>}
            </div>
            <button className="submit-button" type="submit" disabled={!isValid}>
              <span>{isValid ? "Send your message" : "Complete the fields to continue"}</span><span className="button-icon"><Icon name="arrow" /></span>
            </button>
            <p className="privacy-note">By submitting, you agree to be contacted about your enquiry.</p>
          </form>
        </section>
      </section>

      <footer className="footer"><span>© 2025 NORTHSTAR STUDIO</span><span>THOUGHTFUL WORK. GOOD PEOPLE.</span><a href="mailto:hello@northstar.studio">SAY HELLO <Icon name="arrow" /></a></footer>
    </main>
  );
}