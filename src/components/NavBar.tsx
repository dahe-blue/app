import type { ReactNode } from 'react'

interface NavBarProps {
  title: string
  left?: ReactNode
  right?: ReactNode
}

export function NavBar({ title, left, right }: NavBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-gray-200 bg-[#EDEDED] px-3 text-sm">
      <div className="min-w-12">{left}</div>
      <h1 className="text-base font-semibold text-[#191919]">{title}</h1>
      <div className="flex min-w-12 justify-end">{right}</div>
    </header>
  )
}
