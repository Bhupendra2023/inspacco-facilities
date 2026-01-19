'use client'
import { cn } from 'lib/utils'

interface Option {
    value: string
    label: string
}

interface SelectProps {
    options: Option[]
    value?: string
    onChange?: (value: 'active' | 'inactive' | 'closed') => void
    placeholder?: string
    className?: string
}

export function Select({
    options,
    value,
    onChange,
    placeholder = 'Select...',
    className,
}: SelectProps) {
    return (
        <select
            value={value ?? ''}
            onChange={(e: any) => onChange?.(e.target.value)}
            className={cn(
                'w-full rounded-md border-[1px] border-[rgb(166,160,160)] bg-background px-3 mt-2 py-2 text-sm text-foreground',
                'focus:outline-none focus:ring-2 focus:ring-ring',
                className
            )}
        >
            <option value="" disabled>
                {placeholder}
            </option>

            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    )
}
