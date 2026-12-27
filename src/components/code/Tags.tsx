export function Tags({ tech }: { tech: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t} className="border border-line bg-bg px-2 py-1 font-display text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
