"use client"

import { RoleSelector } from "components/role-selector"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="mx-auto flex h-20 max-w-screen-2xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-primary/10 text-primary flex items-center justify-center font-semibold">
            FM
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Facility Manager
          </span>
        </div>

        <RoleSelector />
      </div>
    </header>
  )
}
