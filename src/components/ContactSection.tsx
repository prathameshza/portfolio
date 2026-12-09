import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { person } from "@/data/portfolio";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const emptyValues: Values = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Write the name I should reply to.";
    if (!values.email.trim()) next.email = "Write an email address, like name@domain.com.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Write a full email address with an @ and a dot.";
    if (!values.subject.trim()) next.subject = "Write a subject for the message.";
    if (!values.message.trim()) next.message = "Write the message you want to send.";
    return next;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      setStatus(`${Object.keys(next).length} fields need a fix before the email can open.`);
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
    );
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    setStatus(
      "Your email app should open with the message ready. Nothing sends until you press send there.",
    );
  };

  const fields: {
    id: Field;
    label: string;
    type: string;
    autoComplete: string;
    span: string;
  }[] = [
    { id: "name", label: "Name", type: "text", autoComplete: "name", span: "sm:col-span-1" },
    { id: "email", label: "Email", type: "email", autoComplete: "email", span: "sm:col-span-1" },
    { id: "subject", label: "Subject", type: "text", autoComplete: "off", span: "sm:col-span-2" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-h" className="section-screen !pb-16">
      <div className="wrap">
        <div className="max-w-[640px]">
          <h2
            id="contact-h"
            className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
          >
            Tell me what you're building.
          </h2>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-ink-soft">
            Email is the best way to reach me. The form below opens your email app with the
            message filled in.
          </p>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="card flex h-full flex-col overflow-hidden shadow-card lg:col-span-6">
            <div className="border-b border-line-soft bg-surface px-4 py-3">
              <p className="text-[15px] font-semibold">Reach me</p>
            </div>
            <ul className="flex flex-1 flex-col divide-y divide-line-soft">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: person.email,
                  href: `mailto:${person.email}`,
                  external: false,
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: person.phone,
                  href: person.phoneHref,
                  external: false,
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: person.linkedin.label,
                  href: person.linkedin.href,
                  external: true,
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: person.github.label,
                  href: person.github.href,
                  external: true,
                },
              ].map((row) => (
                <li key={row.label} className="flex-1">
                  <a
                    href={row.href}
                    {...(row.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-full items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line-soft bg-surface text-ink-soft">
                      <row.icon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] leading-4 text-ink-muted">
                        {row.label}
                      </span>
                      <span className="block truncate text-[14px] font-medium text-ink">
                        {row.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line-soft bg-surface text-ink-soft">
                  <MapPin className="h-[17px] w-[17px]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[12px] leading-4 text-ink-muted">Location</span>
                  <span className="block text-[14px] font-medium text-ink">Pune, Maharashtra</span>
                </span>
              </li>
            </ul>
          </div>

          <form
            onSubmit={submit}
            noValidate
            className="card h-full border-line bg-surface p-5 shadow-card md:p-6 lg:col-span-6"
            aria-describedby="contact-note"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.id} className={field.span}>
                  <label htmlFor={`contact-${field.id}`} className="field-label">
                    {field.label}
                  </label>
                  <input
                    id={`contact-${field.id}`}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={values[field.id]}
                    onChange={(event) => update(field.id, event.target.value)}
                    aria-invalid={Boolean(errors[field.id])}
                    aria-describedby={errors[field.id] ? `contact-${field.id}-error` : undefined}
                    className="field-input"
                    placeholder={
                      field.id === "name"
                        ? "Your name"
                        : field.id === "email"
                          ? "you@domain.com"
                          : "What it's about"
                    }
                  />
                  {errors[field.id] && (
                    <p
                      id={`contact-${field.id}-error`}
                      className="mt-1.5 text-[12.5px] leading-4 text-danger"
                    >
                      {errors[field.id]}
                    </p>
                  )}
                </div>
              ))}

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="field-input h-auto py-3"
                  placeholder="What are you working on?"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-[12.5px] leading-4 text-danger">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn btn-primary">
                <Send className="h-4 w-4" aria-hidden="true" />
                Send message
              </button>
              <p id="contact-note" className="text-[12.5px] leading-5 text-ink-muted">
                This opens your email app with the message filled in.
              </p>
            </div>
            <p role="status" className="mt-3 min-h-5 text-[13px] leading-5 text-ink-soft">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
