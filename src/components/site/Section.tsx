type Props = {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
};

export default function Section({ title, subtitle, children, className }: Props) {
  return (
    <section className={`py-8 sm:py-12 ${className ?? ""}`}>
      {(title || subtitle) && (
        <header className="mb-6">
          {title && (
            <h2 className="font-heading text-2xl sm:text-3xl text-[color:var(--sidebar-primary)]">{title}</h2>
          )}
          {subtitle && (
            <p className="text-muted-foreground mt-1 max-w-2xl">{subtitle}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}


