interface SectionHeadingProps {
  title: string;
  subtitle: string;
  inverted?: boolean;
}

export function SectionHeading({ title, subtitle, inverted = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`text-sm font-semibold ${inverted ? 'text-sky-300' : 'text-sky-600'}`}>Trusted support for modern teams</p>
      <h2 className={`mt-3 text-3xl sm:text-4xl font-semibold ${inverted ? 'text-white' : 'text-slate-950'} leading-tight`}>
        {title}
      </h2>
      <p className={`mt-4 text-lg ${inverted ? 'text-slate-300' : 'text-slate-600'}`}>
        {subtitle}
      </p>
    </div>
  );
}
