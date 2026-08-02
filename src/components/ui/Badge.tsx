interface BadgeProps {
  children: string
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
      {children}
    </span>
  )
}
