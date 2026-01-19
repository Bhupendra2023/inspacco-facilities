"use client"

import { useEffect, useRef, useState } from "react"
import { Shield } from "lucide-react"
import { Button } from "components/ui/button"
import type { UserRole } from "lib/types"
import { useAppDispatch, useAppSelector } from "lib/redux/hooks"
import { switchRole } from "lib/redux/slice/authSlice"
import { RootState } from "lib/redux/store"
import { cn } from "lib/utils"

const roles: { value: UserRole; label: string; description: string }[] = [
    { value: "admin", label: "Admin", description: "Full access to all features" },
    { value: "ops", label: "Operations", description: "View & upload documents" },
    { value: "viewer", label: "Viewer", description: "Read-only access" },
]

export function RoleSelector() {
    const dispatch = useAppDispatch()
    const { user } = useAppSelector((state: RootState) => state.auth)

    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClick)
        return () => document.removeEventListener("mousedown", handleClick)
    }, [])

    const handleSwitchRole = (role: UserRole) => {
        dispatch(switchRole(role))
        setOpen(false) 
    }

    return (
        <div ref={ref} className="relative inline-block">
            <Button
                variant="outline"
                size="lg"
                className="gap-2 bg-white capitalize w-40 border-accent"
                onClick={() => setOpen(v => !v)}
            >
                <Shield className="h-4 w-4" />
                Role: {user?.role}
            </Button>

            {open && (
                <div className="absolute right-0 z-50 mt-2 w-56 rounded-md border bg-white shadow-md">
                    {roles.map(role => {
                        const isActive = user?.role === role.value

                        return (
                            <Button
                                variant={'blank'}
                                key={role.value}
                                onClick={() => handleSwitchRole(role.value)}
                                className={cn(
                                    "flex w-full flex-col gap-1 px-3 py-2 group items-start text-sm h-fit hover:bg-primary hover:text-white",
                                    isActive && "bg-accent/10"
                                )}
                            >
                                <span
                                    className={cn(
                                        "font-medium group-hover:text-white capitalize",
                                        isActive ? "text-accent" : "text-foreground",
                                        "group-hover:text-white"
                                    )}
                                >
                                    {role.label}
                                </span>
                                <span className="text-xs  text-muted-foreground group-hover:text-white">
                                    {role.description}
                                </span>
                            </Button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
