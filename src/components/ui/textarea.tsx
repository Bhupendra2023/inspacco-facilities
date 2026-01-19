import * as React from 'react'

import { cn } from 'lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(
                'border-input  mt-2 flex min-h-16 w-full rounded-md border-[1px] border-[rgb(166,160,160)] bg-transparent px-3 py-2 text-base shadow-xs  outline-none  disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                className,
            )}
            {...props}
        />
    )
}

export { Textarea }

