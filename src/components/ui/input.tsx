import * as React from 'react'

import { cn } from 'lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
    return (
        <input
            type={type}
            className={cn(
                ' placeholder:text-muted-foreground mt-2 selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border-[1px] foucs:border-accent border-[rgb(166,160,160)] bg-transparent px-3 py-1 text-base shadow-xs  outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                className,
            )}
            {...props}
        />
    )
}

export { Input }
