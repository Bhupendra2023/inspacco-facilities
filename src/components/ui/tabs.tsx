'use client'

import { useState, ReactNode} from 'react'
import { cn } from 'lib/utils'


export interface Tab {
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  className?: string
  defaultIndex?: number
}

export default function Tabs({
  tabs,
  className,
  defaultIndex = 0,
}: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)

  const handleTabClick = (index: number, e?: React.MouseEvent) => {
    e?.stopPropagation()
    setActiveIndex(index)
  }
  return (
    <div className={cn('w-full', className)}>
      <div className="relative flex items-center gap-2">
        <div
          className="relative flex-1 overflow-hidden"
        >
          <div
            className="flex gap-1 overflow-x-auto scrollbar-hide scroll-smooth"
          >
            {tabs.map((tab, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  type="button"
                  key={`${tab.label}-${index}`}
                  onClick={(e) => handleTabClick(index, e)}
                  className={cn(
                    'h-10 px-4 sm:px-6 text-xs sm:text-sm font-medium transition-colors text-center whitespace-nowrap flex-shrink-0 rounded-md border-0',
                    isActive
                      ? 'text-white bg-primary'
                      : 'text-muted-foreground hover:text-foreground bg-transparent'
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

      </div>

      <div className="mt-6 w-full">
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex
          return (
            <div
              key={`content-${tab.label}-${index}`}
              className={cn(
                'w-full transition-opacity duration-200',
                isActive ? 'opacity-100' : 'hidden opacity-0'
              )}
              role="tabpanel"
              aria-hidden={!isActive}
            >
              {tab.content}
            </div>
          )
        })}
      </div>
    </div>
  )
}