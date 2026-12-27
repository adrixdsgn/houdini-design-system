export function PageHeader({ section, title, children }: { section: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-10">
      <p className="text-sm text-muted-foreground">{section}</p>
      <h1 className="mt-1 text-4xl font-black tracking-tight">{title}</h1>
      {children && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </header>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 mb-4 text-2xl font-bold">{children}</h2>
}
