import type { ReactNode } from "react";

/**
 * The phone + e-mail column beside the contact, claim and application forms.
 * Each block (icon, label and value) is one link, so the whole of it calls or
 * opens a mail (meeting 2026-10-19: "make the email and tel number clickable");
 * the underline and arrow show that it is one.
 */
export function ContactChannels({
  phoneLabel,
  mailLabel,
  email,
  className = "",
}: {
  phoneLabel: string;
  mailLabel: string;
  email: string;
  className?: string;
}) {
  return (
    <div className={`space-y-8 text-center ${className}`}>
      <Channel href="tel:+3250461046" label={phoneLabel} value="+32 50 46 10 46" icon={<PhoneIcon />} />
      <Channel href={`mailto:${email}`} label={mailLabel} value={email} icon={<MailIcon />} />
    </div>
  );
}

function Channel({
  href,
  label,
  value,
  icon,
}: {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <a href={href} className="group block text-brand-navy">
      {icon}
      <span className="mt-2 block text-xs font-semibold uppercase tracking-widest">{label}</span>
      {/* No arrow: beside the forms the column is 200px wide, and an arrow
          pushed the e-mail address onto two lines, off centre (Janne,
          2026-10-19). The underline still marks it as a link. */}
      <span className="mt-0.5 inline-block text-sm text-brand-ink underline decoration-brand-line underline-offset-4 transition-colors group-hover:text-brand-navy group-hover:decoration-brand-navy">
        {value}
      </span>
    </a>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mx-auto h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.32.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mx-auto h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
