export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <section className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-14 md:px-6 md:py-20">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sidebar-primary">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="max-w-2xl text-lg leading-relaxed text-sidebar-foreground/80 text-pretty">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

export function Container({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20 ${className}`}>
      {children}
    </div>
  )
}
