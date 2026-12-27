export function PageStub({ title, next }: { title: string; next: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-12">
      <h1 className="font-display text-4xl sm:text-6xl">{title}</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">{next}</p>
    </div>
  );
}
