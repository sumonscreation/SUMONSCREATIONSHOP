import { ChevronRight } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router";
import { useShop } from "../store";

export const cta =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-7 text-xs font-semibold uppercase tracking-[0.18em] transition-colors disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const ctaSolid = `${cta} bg-primary text-primary-foreground hover:bg-primary/90`;
export const ctaOutline = `${cta} border border-foreground/30 hover:border-foreground hover:bg-foreground hover:text-background`;
export const wrap = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10";

export function Logo() {
  return (
    <Link to="/" data-logo aria-label="Sumons Creation — home" className="flex flex-col items-center leading-none text-primary">
      <span className="font-display text-2xl font-bold tracking-[0.12em] sm:text-[1.7rem]">SUMONS</span>
      <span className="mt-0.5 flex items-center gap-1.5 text-[0.55rem] font-medium tracking-[0.5em]">
        <i className="h-px w-4 bg-gold" />
        <span className="-mr-[0.5em]">CREATION</span>
        <i className="h-px w-4 bg-gold" />
      </span>
    </Link>
  );
}

export function SectionTitle({ eyebrow, title, to, link }: { eyebrow: string; title: string; to?: string; link?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow mb-2 text-muted-foreground">{eyebrow}</p>
        <h2 className="font-display text-3xl font-semibold sm:text-5xl">{title}</h2>
      </div>
      {to && (
        <Link to={to} className="eyebrow flex items-center gap-1 border-b border-gold pb-1">
          {link} <ChevronRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  const { t } = useShop();
  return (
    <header className="border-b bg-secondary/60">
      <div className={`${wrap} py-10 sm:py-16`}>
        <nav className="mb-4 flex gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">{t("Home", "হোম")}</Link>
          <span>/</span>
          <span className="text-foreground">{title}</span>
        </nav>
        <h1 className="font-display text-4xl font-semibold sm:text-6xl">{title}</h1>
        {intro && <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">{intro}</p>}
      </div>
    </header>
  );
}

export function EmptyState({ icon, title, text, to = "/shop", action }: { icon: ReactNode; title: string; text: string; to?: string; action: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-20 text-center">
      <div className="text-gold">{icon}</div>
      <h2 className="font-display text-3xl font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{text}</p>
      <Link to={to} className={`${ctaSolid} mt-3`}>{action}</Link>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="border-l-2 border-gold bg-secondary/70 px-4 py-3 text-xs text-muted-foreground">{children}</p>;
}

const control =
  "w-full rounded-sm border border-input bg-background px-3 text-base outline-none focus:border-ring focus:ring-1 focus:ring-ring aria-invalid:border-destructive sm:text-sm";

type FieldBase = { label: string; error?: string | undefined };

function FieldShell({ id, label, error, children }: FieldBase & { id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function Field({ label, error, ...props }: FieldBase & ComponentProps<"input">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`${control} h-11`} {...props} />
    </FieldShell>
  );
}

export function TextArea({ label, error, ...props }: FieldBase & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea id={id} rows={3} aria-invalid={!!error} className={`${control} py-2`} {...props} />
    </FieldShell>
  );
}

export function Select({ label, error, children, ...props }: FieldBase & ComponentProps<"select">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <select id={id} aria-invalid={!!error} className={`${control} h-11`} {...props}>{children}</select>
    </FieldShell>
  );
}

export const isMobile = (v: string) => /^01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""));
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
